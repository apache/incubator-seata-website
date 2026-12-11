---
title: 性能测试报告
keywords: [Seata, seata-go, TCC, Getty, 性能测试报告, 吞吐压测]
description: Apache Seata 性能测试报告，包含 Seata-Go TCC 端到端吞吐压测方法、Getty 请求路径优化对照数据与复现步骤。
---

# 性能测试报告

## 概述 {#reading-overview}

本文档汇总 Apache Seata 的可复现性能测试报告。当前收录 **Seata-Go TCC 模式端到端吞吐压测与 Getty 通信路径优化** 的实测结果与复现指南；其他事务模式（AT、XA、Saga）及 Java 客户端的压测报告欢迎社区按相同规范继续补充。

:::note 测试口径说明
本报告测试的是 `seata-go` 客户端通过真实 Getty/TCP 协议对接 Seata Server 的 **端到端 TCC 事务吞吐**（单 TCC 分支、Try/Confirm 仅做内存计数、不含业务数据库）。数据用于评估事务通信框架开销与优化效果，既不是孤立的网络带宽微基准，也不等同于包含业务数据库 I/O 的生产环境吞吐承诺。
:::

## Seata-Go TCC 吞吐压测

### 测试环境与配置

为避免跨批次波动并保证数据可复现，所有对照测试在固定配置下完成：

| 项目 | 配置 |
| :--- | :--- |
| 宿主机与虚拟机 | Apple M5（10 CPU、24 GiB 内存），Docker Desktop Linux ARM64 VM（10 vCPU、约 7.75 GiB 内存） |
| 部署拓扑 | 客户端与 Seata Server 分别运行在两个独立 Linux ARM64 容器中，经同一 Docker `bridge` 网络直连，未设置单容器 CPU/内存上限 |
| 客户端运行时 | Go `1.24.3`（`linux/arm64`），单个长连接 Getty 会话 |
| Seata Server | `apache/seata-server:2.6.0`（Java 8u422、`file` 存储模式、`-Xms2g -Xmx2g`、默认日志配置） |
| 事务负载 | 单 TCC 分支、0 字节业务 payload、内存计数 Try/Confirm，关闭批量发送（`batch-send-request: false`）与防悬挂表（`tcc.fence.enable: false`） |

### 压测设计与统计口径

压测基于 `seata-go` 仓库中的 `benchmark/tcc` 集成压测套件执行，遵循以下口径：

- **正确性校验**：每笔事务必须同时满足 Try 成功、全局状态 `Committed` 且 Confirm 回调次数与成功事务数完全一致（`Try == Confirm == Succeeded`）；出现失败、缺失 Confirm 或意外 Cancel 时当次运行直接判定失败。
- **阶段与轮换**：单次运行预热 `10 s`、正式测量 `30 s`，轮次间空闲约 `10 s`，同一时间仅运行一个客户端。闭环 worker 等待事务提交与 Confirm 回调完成后发起下一笔事务，测量结束后的在途事务排空（drain）耗时计入 TPS 分母。
- **对照矩阵**：3 个客户端版本 × 4 个并发数（`1 / 2 / 4 / 8`）× 2 个 `GOMAXPROCS`（`4 / 8`）× 每点 3 次重复，共 **72 次有效运行**。每个 `(GOMAXPROCS, 并发数)` 单元内按 `B-S-O / S-O-B / O-B-S` 顺序轮换，不做离群值剔除，全部给出 `中位数 (最小值–最大值)`。
- **延迟与资源采样**：延迟 P95/P99 取直方图桶上界（相对桶宽不超过 `1/64`，约 `1.5625%`），表格展示 **3 次运行各自 P95/P99 的中位数**；客户端资源每 `500 ms`（含起止快照）采样一次，记录 cgroup v2 CPU 核数、cgroup 内存峰值、进程 RSS 峰值与 goroutine 峰值。

对比的三个客户端版本分别为：

- **基线**：优化前的客户端实现。
- **单会话优化**：仅启用 `RandomLoadBalance` 单可用连接快速路径。
- **两项优化**：单会话优化叠加标准库 `time.NewTimer` 超时管理。

## Getty 请求路径优化

在正式吞吐测试之外，我们单独采集了客户端 CPU Profile（覆盖初始化、`10 s` 预热与 `60 s` 负载，采样轮次 TPS 不计入主表），定位并消除了两项客户端侧热路径开销。

### 1. 同步等待改为可取消的标准库定时器

优化前，`pkg/remoting/getty/getty_client.go` 的 `syncCallback` 每次同步 RPC 均通过 `gxtime.GetDefaultTimerWheel().After(rpcRequestTimeout)` 注册一个 20 秒超时节点。由于正常响应通常在 `1–3 ms` 内返回且旧实现无法在响应到达时取消超时节点，大量已完成请求持续在时间轮链表中堆积，导致 `NewTimerWheel.func1` 占用 **36.2%–48.0%** 的客户端采样 CPU，并显著推高内存占用与 GC 扫描开销。

优化后替换为标准库 `time.NewTimer` 并使用 `defer timer.Stop()`，在等待结束后立即释放定时器，同时保留原有 20 秒超时与 `RemoveMessageFuture` 清理语义：

```go
// pkg/remoting/getty/getty_client.go
defer g.gettyRemoting.RemoveMessageFuture(reqMsg.ID)
timer := time.NewTimer(rpcRequestTimeout)
defer timer.Stop()
select {
case <-timer.C:
    log.Errorf("wait resp timeout: %#v", reqMsg)
    return nil, fmt.Errorf("wait response timeout, request: %#v", reqMsg)
case <-respMsg.Done:
    return respMsg.Resp, respMsg.Err
}
```

### 2. 单可用连接跳过随机数源初始化

优化前，`pkg/remoting/loadbalance/random_loadbalance.go` 在过滤已关闭连接后，每次请求都调用 `rand.New(rand.NewSource(time.Now().UnixNano())).Intn(len(keys))`。在仅连接单个可用会话的场景下，逐次构造随机数源占用了 **7.1%–7.7%** 的基线客户端 CPU 采样时间。

优化后在过滤已关闭连接后增加单连接快速返回路径（多连接部署继续使用原有随机选择逻辑）：

```go
// pkg/remoting/loadbalance/random_loadbalance.go
if len(keys) == 0 {
    return nil
}
if len(keys) == 1 {
    return keys[0]
}
// random in keys
randomIndex := rand.New(rand.NewSource(time.Now().UnixNano())).Intn(len(keys))
return keys[randomIndex]
```

## 压测结果分析

### 吞吐量与事务延迟

下图展示了全部 72 次有效运行在 `GOMAXPROCS=4` 与 `GOMAXPROCS=8` 下的吞吐（TPS）、P95 延迟与 P99 延迟（散点为全部 3 次原始值，折线与须线分别表示中位数与最小–最大值范围）：

![Seata-Go TCC 吞吐与延迟对比](/img/doc/seata-go-performance/01-performance.png)

#### GOMAXPROCS = 4

| 并发数 | 基线 TPS | 单会话优化 TPS | 两项优化 TPS | 相对基线 |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1,087.68 (1,074.70–1,088.44) | 1,134.48 (1,079.57–1,137.73) | 1,279.93 (1,274.36–1,298.35) | +17.7% |
| 2 | 1,628.95 (1,612.05–1,643.23) | 1,717.01 (1,684.93–1,717.14) | 1,872.11 (1,860.93–1,896.89) | +14.9% |
| 4 | 2,541.04 (2,483.98–2,558.01) | 2,652.37 (2,506.17–2,657.66) | 2,902.23 (2,853.82–2,935.03) | +14.2% |
| 8 | 3,728.61 (3,591.20–3,737.96) | 3,919.54 (3,766.80–3,990.31) | 4,385.20 (4,383.40–4,449.87) | +17.6% |

| 并发数 | 版本 | P95 (ms) | P99 (ms) |
| ---: | :--- | ---: | ---: |
| 1 | 基线 / 单会话 / 两项优化 | 1.311 / 1.262 / 1.180 | 1.671 / 1.704 / 1.360 |
| 2 | 基线 / 单会话 / 两项优化 | 1.688 / 1.638 / 1.491 | 2.949 / 2.785 / 1.802 |
| 4 | 基线 / 单会话 / 两项优化 | 2.589 / 2.490 / 1.982 | 4.391 / 4.325 / 2.687 |
| 8 | 基线 / 单会话 / 两项优化 | 3.768 / 3.637 / 2.720 | 5.767 / 5.767 / 3.604 |

#### GOMAXPROCS = 8

| 并发数 | 基线 TPS | 单会话优化 TPS | 两项优化 TPS | 相对基线 |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1,058.31 (1,046.89–1,082.60) | 1,073.35 (1,055.53–1,128.60) | 1,238.91 (1,227.16–1,245.39) | +17.1% |
| 2 | 1,644.85 (1,574.50–1,652.03) | 1,727.80 (1,648.92–1,732.45) | 1,850.32 (1,818.25–1,896.98) | +12.5% |
| 4 | 2,518.36 (2,507.24–2,519.97) | 2,683.49 (2,607.01–2,766.89) | 2,939.41 (2,848.84–2,944.88) | +16.7% |
| 8 | 3,596.41 (3,581.07–3,611.04) | 3,733.11 (3,574.70–3,818.91) | 4,343.01 (4,098.61–4,349.88) | +20.8% |

| 并发数 | 版本 | P95 (ms) | P99 (ms) |
| ---: | :--- | ---: | ---: |
| 1 | 基线 / 单会话 / 两项优化 | 1.343 / 1.311 / 1.212 | 1.786 / 1.786 / 1.425 |
| 2 | 基线 / 单会话 / 两项优化 | 1.671 / 1.573 / 1.524 | 3.015 / 2.851 / 1.933 |
| 4 | 基线 / 单会话 / 两项优化 | 2.621 / 2.392 / 1.982 | 4.915 / 4.588 / 2.753 |
| 8 | 基线 / 单会话 / 两项优化 | 4.096 / 3.867 / 2.753 | 7.340 / 7.340 / 3.637 |

- **吞吐提升**：全部 8 个配置点上，两项优化使成功 TPS 中位数提升 **+12.5% 至 +20.8%**，8 并发下达到 **4,385.20 TPS**（`GOMAXPROCS=4`，+17.6%）与 **4,343.01 TPS**（`GOMAXPROCS=8`，+20.8%）。
- **尾延迟收敛**：8 并发下，`GOMAXPROCS=4` 的 P95 / P99 中位数分别下降 **27.8% / 37.5%**，`GOMAXPROCS=8` 的 P95 / P99 分别下降 **32.8% / 50.4%**。
- **归因说明**：两项优化按累计方式评估，实验未单独隔离“仅修改定时器”的中间版本。

### 客户端资源开销

下图展示了客户端容器的 CPU 核数、采样 cgroup 内存峰值与 goroutine 峰值（内存与 goroutine 峰值为 `500 ms` 采样及起止快照的最大值，可能漏掉短暂瞬时尖峰）：

![Seata-Go TCC 客户端资源开销对比](/img/doc/seata-go-performance/02-client-resources.png)

| 配置 | 客户端 CPU (cores) 基线 → 优化 | cgroup 内存峰值 (MiB) 基线 → 优化 | RSS 峰值 (MiB) 基线 → 优化 | Goroutine 峰值 |
| :--- | ---: | ---: | ---: | ---: |
| G4 / 1 并发 | 1.42 → 0.41 (-71.2%) | 97.0 → 50.6 (-47.9%) | 83.4 → 38.8 | 21 |
| G4 / 2 并发 | 1.69 → 0.64 (-62.0%) | 119.2 → 52.3 (-56.1%) | 106.6 → 38.9 | 23 |
| G4 / 4 并发 | 2.05 → 0.90 (-56.1%) | 163.1 → 54.0 (-66.9%) | 145.5 → 41.5 | 27 |
| G4 / 8 并发 | 2.38 → 1.18 (-50.5%) | 313.7 → 57.3 (-81.7%) | 226.3 → 41.6 | 35 |
| G8 / 1 并发 | 1.44 → 0.40 (-72.0%) | 99.9 → 56.7 (-43.3%) | 87.0 → 41.3 | 21 |
| G8 / 2 并发 | 1.75 → 0.66 (-62.5%) | 128.4 → 53.9 (-58.0%) | 109.9 → 40.8 | 23 |
| G8 / 4 并发 | 2.13 → 0.94 (-56.1%) | 183.2 → 56.1 (-69.4%) | 144.9 → 40.9 | 27 |
| G8 / 8 并发 | 2.58 → 1.23 (-52.0%) | 265.5 → 57.1 (-78.5%) | 190.1 → 43.1 | 35 |

在吞吐提升的同时，客户端 CPU 占用整体下降 **50.5%–72.0%**；采样 cgroup 内存峰值从随并发攀升（最高 `313.7 MiB`）收敛并稳定在 **`50.6–57.3 MiB`**，goroutine 峰值完全保持不变。

### CPU 热点与火焰图验证

在 `4 并发 / G4`、`8 并发 / G4`、`8 并发 / G8` 三组配置下对三个版本分别采集了独立的客户端 CPU Profile（覆盖初始化、`10 s` 预热与 `60 s` 负载）：

![三版本客户端 CPU 热点占比对比](/img/doc/seata-go-performance/03-cpu-hotspots.png)

| 配置 | 版本 | CPU 总样本 (s) | TimerWheel 占比 | LoadBalance 占比 |
| :--- | :--- | ---: | ---: | ---: |
| 4 并发 / G4 | 基线 / 单会话 / 两项优化 | 139.91 / 131.58 / 57.24 | 47.95% / 51.29% / 0.00% | 7.07% / 0.08% / 0.12% |
| 8 并发 / G4 | 基线 / 单会话 / 两项优化 | 167.10 / 155.22 / 74.80 | 40.36% / 43.04% / 0.01% | 7.67% / 0.12% / 0.23% |
| 8 并发 / G8 | 基线 / 单会话 / 两项优化 | 181.35 / 161.61 / 78.62 | 36.17% / 41.12% / 0.00% | 7.57% / 0.11% / 0.24% |

对比 `4 并发 / GOMAXPROCS=4` 优化前后的客户端 CPU 火焰图（调用根在底部，宽度代表该次采样 CPU 占比，省略窄于 `0.1%` 的调用栈）：

- **基线火焰图（139.91 CPU 样本秒）**：左侧大块为 `NewTimerWheel.func1` / `insertTimerNode` / `insertSlot`，中间为随之触发的后台 GC 扫描（`gcBgMarkWorker`）。

![基线版本客户端 CPU 火焰图](/img/doc/seata-go-performance/04-baseline-flamegraph.png)

- **优化后火焰图（57.24 CPU 样本秒）**：`TimerWheel` 与 `RandomLoadBalance` 热点消失，CPU 样本回归到网络 I/O 系统调用与事务执行路径。

![优化后客户端 CPU 火焰图](/img/doc/seata-go-performance/05-optimized-flamegraph.png)

> 提示：各份诊断 Profile 的 CPU 总样本量不同，归一化占比变化不能直接等同于绝对 CPU 节省比例；`0.00%` 表示在该次样本显示精度内未采到，不证明函数永不执行。

## 本地复现步骤

拉取 [Apache Seata-Go](https://github.com/apache/incubator-seata-go) 仓库（需 Go 1.20+）并启动可连通的 Seata Server 后，可在仓库根目录复现压测。

### 1. 准备客户端配置

创建本地配置文件 `seatago.yml`（按实际环境替换 `127.0.0.1:8091`）：

```yaml
seata:
  enabled: true
  application-id: seata-go-tcc-benchmark
  tx-service-group: default_tx_group
  registry:
    type: file
  service:
    vgroup-mapping:
      default_tx_group: default
    grouplist:
      default: 127.0.0.1:8091
  transport:
    protocol: seata
    compressor: none
    enable-tm-client-batch-send-request: false
    enable-rm-client-batch-send-request: false
  tcc:
    fence:
      enable: false
```

通过环境变量指定该配置文件的绝对路径：

```bash
export SEATA_GO_CONFIG_PATH=/absolute/path/to/seatago.yml
```

### 2. 执行冒烟测试与压测

校验单笔 TCC 事务链路：

```bash
go test -run '^TestTCCSmoke$' -count=1 -v -timeout 90s ./benchmark/tcc
```

运行固定时长负载测试并保存 JSON 结果（输出目录需提前存在，每次运行使用独立文件名）：

```bash
mkdir -p results
go test -run '^TestTCCLoad$' -count=1 -v -timeout 5m ./benchmark/tcc -args \
  -tcc.load -tcc.concurrency=4 -tcc.gomaxprocs=4 \
  -tcc.warmup=10s -tcc.duration=30s -tcc.output="$PWD/results/tcc-c4-g4-r1.json"
```

可选参数与环境变量：

- `SEATA_SERVER_VERSION`、`SEATA_SERVER_STORE_MODE`、`SEATA_SERVER_HEAP`、`SEATA_BENCH_TOPOLOGY`：在输出 JSON 中记录服务端与部署拓扑元数据。
- `-tcc.payload-bytes`：附加指定字节数的 ASCII 业务负载（编码消息超过默认 100 KiB Getty 帧长上限时，需同步调大 `seata.remoting.session.max-msg-len` 及服务端帧长与分支数据限制）。

如需标准 Go benchmark 输出及内存分配统计：

```bash
go test -run '^$' -bench '^BenchmarkTCC$' -benchtime=10s -count=3 \
  -timeout 3m ./benchmark/tcc -args -tcc.concurrency=4 -tcc.gomaxprocs=4
```

## 边界限制与后续优化方向

### 结果边界

- **负载边界**：单 TCC 分支、0 字节 payload、内存计数 Try/Confirm，不含业务数据库 I/O，关闭批处理与 TCC fence，不代表包含数据库事务的生产业务吞吐上限。
- **拓扑边界**：客户端与 Seata Server 运行在同一宿主机及 Docker Desktop VM 内的不同容器中，未配置独立 CPU 上限与连续温度/频率监测；轮换执行可减弱顺序偏差，但不能等价于两台独立物理机或跨机房网络环境的结果。
- **统计与适用范围**：每点 3 次重复用于刻画当前环境观测波动，不构成统计显著性证明；`RandomLoadBalance` 的单连接快速路径仅在存在单个可用连接时生效，多连接场景保持原有随机选择。
- **异常运行处理**：压测套件不放宽事务计数校验；早期某次基线预热出现 1 笔 Confirm 计数偏差的运行已按规则直接拒绝并排除，跨批次探索性数据也已由完整三版本轮换组整体替换。

### 后续关注热点

移除 `TimerWheel` 与 `RandomLoadBalance` 开销后，优化版 CPU Profile 显示出下一阶段值得评估的方向：

- **分支注册路径的本机 IP 获取**：在三份优化后 CPU Profile 中，`tcc.(*TCCServiceProxy).initActionContext` 调用 `gost/net.GetLocalIP`（底层经 `net.Interfaces` / `syscall.NetlinkRIB`）累计占客户端采样 CPU 的 **21.3%–25.2%**（例如 `4 并发 / G4` 占 `12.21 s / 57.24 s`），缓存本机 IP 有望进一步降低客户端 CPU 消耗与延迟。
- **多会话负载均衡与更多场景**：在多 Seata Server 会话部署下进一步优化随机数生成开销，并结合 `benchmark/tcc` 补充请求批处理、非零 payload 及跨物理机拓扑的对比数据。
