---
title: Performance Testing Report
keywords: [Seata, seata-go, TCC, Getty, Performance Testing Report, Benchmark]
description: Apache Seata performance testing report covering the reproducible Seata-Go TCC throughput benchmark, Getty request-path optimizations, and reproduction guide.
---

# Performance Testing Report

## Overview {#reading-overview}

This document collects reproducible performance testing reports for Apache Seata. It currently covers the **Seata-Go TCC end-to-end throughput benchmark and Getty request-path optimizations**. Community reports for other transaction modes (AT, XA, Saga) and the Java client are welcome following the same reproducible format.

:::note Scope Note
This report measures **end-to-end TCC transaction throughput** from `seata-go` to Seata Server over real Getty/TCP (one TCC branch, in-memory Try/Confirm counters, no business database). Results evaluate transaction communication overhead and optimization impact rather than isolated transport bandwidth or database-backed production throughput guarantees.
:::

## Seata-Go TCC Throughput Benchmark

### Environment and Configuration

All comparison runs were collected under one fixed setup to limit cross-batch drift:

| Item | Configuration |
| :--- | :--- |
| Host and VM | Apple M5 (10 CPUs, 24 GiB RAM), Docker Desktop Linux ARM64 VM (10 vCPUs, ~7.75 GiB RAM) |
| Deployment Topology | Client and Seata Server ran in two separate Linux ARM64 containers over the same Docker `bridge` network on one host/VM, without per-container CPU or memory limits |
| Client Runtime | Go `1.24.3` (`linux/arm64`), one long-lived Getty session |
| Seata Server | `apache/seata-server:2.6.0` (Java 8u422, `file` store, `-Xms2g -Xmx2g`, default logging) |
| Workload | One TCC branch, 0-byte payload, in-memory Try/Confirm counters, batching disabled (`batch-send-request: false`), TCC fence disabled (`tcc.fence.enable: false`) |

### Benchmark Design and Metrics

Runs were executed using the opt-in `benchmark/tcc` integration suite in `seata-go`:

- **Correctness validation**: every counted transaction must succeed in Try, reach global `Committed` status, and match Confirm callbacks (`Try == Confirm == Succeeded`). Any failure, missing Confirm, or unexpected Cancel fails the run.
- **Warm-up, drain, and rotation**: each run warmed up for `10 s` and measured for `30 s`, with ~`10 s` idle rest between runs and only one active load client. Closed-loop workers wait for Commit and Confirm completion before starting the next transaction; in-flight drain time is included in the TPS denominator.
- **Comparison matrix**: 3 client revisions × 4 worker counts (`1 / 2 / 4 / 8`) × 2 `GOMAXPROCS` values (`4 / 8`) × 3 repetitions = **72 valid runs**. Within each `(GOMAXPROCS, workers)` unit, revisions rotated as `B-S-O / S-O-B / O-B-S`. No outlier trimming was applied; results report `median (min–max)`.
- **Latency and resource sampling**: P95 and P99 latencies use histogram bucket upper bounds (at most `1/64`, or ~`1.5625%`, relative bucket width), reporting the **median of per-run percentiles** across three runs. Client resources are sampled every `500 ms` (plus start/end snapshots): Linux cgroup v2 CPU cores, sampled cgroup memory peak, process RSS peak, and sampled goroutine peak.

Compared client revisions:

- **Baseline**: pre-optimization client.
- **Single-Session**: `RandomLoadBalance` single-connection fast path only.
- **Optimized**: single-connection fast path plus standard `time.NewTimer` request timeout handling.

## Getty Request-Path Optimizations

Separate diagnostic CPU profiles (covering initialization, `10 s` warm-up, and `60 s` load; excluded from official TPS tables) identified and eliminated two client-side request-path hotspots.

### 1. Replacing Uncancelled TimerWheel Timeouts with `time.NewTimer`

Previously, `syncCallback` in `pkg/remoting/getty/getty_client.go` called `gxtime.GetDefaultTimerWheel().After(rpcRequestTimeout)` (20 s timeout) on every synchronous RPC. Because normal responses arrive within `1–3 ms` without cancelling the wheel node, tens of thousands of completed requests accumulated live 20-second nodes in the wheel, causing `NewTimerWheel.func1` to consume **36.2%–48.0%** of sampled client CPU time while driving up heap retention and GC scanning.

Replacing it with Go's standard `time.NewTimer` and `defer timer.Stop()` cancels the timer as soon as the response wait ends while preserving the 20-second timeout and `RemoveMessageFuture` cleanup:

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

### 2. Skipping Random-Source Initialization for a Single Connection

Previously, `RandomLoadBalance` in `pkg/remoting/loadbalance/random_loadbalance.go` filtered closed sessions and then executed `rand.New(rand.NewSource(time.Now().UnixNano())).Intn(len(keys))` on every request—even when only one active connection existed. That per-request initialization accounted for **7.1%–7.7%** of baseline client CPU samples.

Adding a single-connection fast path after filtering closed sessions removes this overhead while keeping randomized selection for multi-connection deployments:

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

## Benchmark Results

### Throughput and Latency

The figure below summarizes all 72 valid runs across `GOMAXPROCS=4` and `GOMAXPROCS=8` for throughput (TPS), P95 latency, and P99 latency (dots show all three individual runs; markers and whiskers show the median and min–max range):

![Seata-Go TCC throughput and latency](/img/doc/seata-go-performance/01-performance.png)

#### GOMAXPROCS = 4

| Workers | Baseline TPS | Single-Session TPS | Optimized TPS | Delta |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1,087.68 (1,074.70–1,088.44) | 1,134.48 (1,079.57–1,137.73) | 1,279.93 (1,274.36–1,298.35) | +17.7% |
| 2 | 1,628.95 (1,612.05–1,643.23) | 1,717.01 (1,684.93–1,717.14) | 1,872.11 (1,860.93–1,896.89) | +14.9% |
| 4 | 2,541.04 (2,483.98–2,558.01) | 2,652.37 (2,506.17–2,657.66) | 2,902.23 (2,853.82–2,935.03) | +14.2% |
| 8 | 3,728.61 (3,591.20–3,737.96) | 3,919.54 (3,766.80–3,990.31) | 4,385.20 (4,383.40–4,449.87) | +17.6% |

| Workers | Revision | P95 (ms) | P99 (ms) |
| ---: | :--- | ---: | ---: |
| 1 | Baseline / Single-Session / Optimized | 1.311 / 1.262 / 1.180 | 1.671 / 1.704 / 1.360 |
| 2 | Baseline / Single-Session / Optimized | 1.688 / 1.638 / 1.491 | 2.949 / 2.785 / 1.802 |
| 4 | Baseline / Single-Session / Optimized | 2.589 / 2.490 / 1.982 | 4.391 / 4.325 / 2.687 |
| 8 | Baseline / Single-Session / Optimized | 3.768 / 3.637 / 2.720 | 5.767 / 5.767 / 3.604 |

#### GOMAXPROCS = 8

| Workers | Baseline TPS | Single-Session TPS | Optimized TPS | Delta |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1,058.31 (1,046.89–1,082.60) | 1,073.35 (1,055.53–1,128.60) | 1,238.91 (1,227.16–1,245.39) | +17.1% |
| 2 | 1,644.85 (1,574.50–1,652.03) | 1,727.80 (1,648.92–1,732.45) | 1,850.32 (1,818.25–1,896.98) | +12.5% |
| 4 | 2,518.36 (2,507.24–2,519.97) | 2,683.49 (2,607.01–2,766.89) | 2,939.41 (2,848.84–2,944.88) | +16.7% |
| 8 | 3,596.41 (3,581.07–3,611.04) | 3,733.11 (3,574.70–3,818.91) | 4,343.01 (4,098.61–4,349.88) | +20.8% |

| Workers | Revision | P95 (ms) | P99 (ms) |
| ---: | :--- | ---: | ---: |
| 1 | Baseline / Single-Session / Optimized | 1.343 / 1.311 / 1.212 | 1.786 / 1.786 / 1.425 |
| 2 | Baseline / Single-Session / Optimized | 1.671 / 1.573 / 1.524 | 3.015 / 2.851 / 1.933 |
| 4 | Baseline / Single-Session / Optimized | 2.621 / 2.392 / 1.982 | 4.915 / 4.588 / 2.753 |
| 8 | Baseline / Single-Session / Optimized | 4.096 / 3.867 / 2.753 | 7.340 / 7.340 / 3.637 |

- **Throughput gain**: across all 8 cells, the combined changes raised median successful TPS by **+12.5% to +20.8%**, reaching **4,385.20 TPS** (`GOMAXPROCS=4`, 8 workers, +17.6%) and **4,343.01 TPS** (`GOMAXPROCS=8`, 8 workers, +20.8%).
- **Tail-latency reduction**: at 8 workers, median P95 / P99 fell by **27.8% / 37.5%** under `GOMAXPROCS=4` and by **32.8% / 50.4%** under `GOMAXPROCS=8`.
- **Attribution note**: the two optimizations are evaluated cumulatively rather than isolating the timer change on its own.

### Client Resource Footprint

The chart below shows client-container CPU cores, sampled cgroup memory peak, and sampled goroutine peak (memory and goroutine peaks are maxima of `500 ms` samples plus start/end snapshots; brief spikes may be missed):

![Seata-Go TCC client resource usage](/img/doc/seata-go-performance/02-client-resources.png)

| Config | Client CPU (cores) Baseline → Optimized | cgroup Memory Peak (MiB) Baseline → Optimized | RSS Peak (MiB) Baseline → Optimized | Goroutine Peak |
| :--- | ---: | ---: | ---: | ---: |
| G4 / 1w | 1.42 → 0.41 (-71.2%) | 97.0 → 50.6 (-47.9%) | 83.4 → 38.8 | 21 |
| G4 / 2w | 1.69 → 0.64 (-62.0%) | 119.2 → 52.3 (-56.1%) | 106.6 → 38.9 | 23 |
| G4 / 4w | 2.05 → 0.90 (-56.1%) | 163.1 → 54.0 (-66.9%) | 145.5 → 41.5 | 27 |
| G4 / 8w | 2.38 → 1.18 (-50.5%) | 313.7 → 57.3 (-81.7%) | 226.3 → 41.6 | 35 |
| G8 / 1w | 1.44 → 0.40 (-72.0%) | 99.9 → 56.7 (-43.3%) | 87.0 → 41.3 | 21 |
| G8 / 2w | 1.75 → 0.66 (-62.5%) | 128.4 → 53.9 (-58.0%) | 109.9 → 40.8 | 23 |
| G8 / 4w | 2.13 → 0.94 (-56.1%) | 183.2 → 56.1 (-69.4%) | 144.9 → 40.9 | 27 |
| G8 / 8w | 2.58 → 1.23 (-52.0%) | 265.5 → 57.1 (-78.5%) | 190.1 → 43.1 | 35 |

While delivering higher throughput, client CPU consumption dropped by **50.5%–72.0%** across the matrix. Sampled cgroup memory peak flattened to **`50.6–57.3 MiB`** across all worker counts (down from `313.7 MiB` at `G4 / 8w`), with identical goroutine peaks.

### CPU Profile and Flame Graph Verification

Separate diagnostic CPU profiles were collected for each of the three revisions at `4w / G4`, `8w / G4`, and `8w / G8` (covering initialization, `10 s` warm-up, and `60 s` load):

![Client CPU hotspot comparison across three revisions](/img/doc/seata-go-performance/03-cpu-hotspots.png)

| Config | Revision | CPU Samples (s) | TimerWheel Share | LoadBalance Share |
| :--- | :--- | ---: | ---: | ---: |
| 4w / G4 | Baseline / Single-Session / Optimized | 139.91 / 131.58 / 57.24 | 47.95% / 51.29% / 0.00% | 7.07% / 0.08% / 0.12% |
| 8w / G4 | Baseline / Single-Session / Optimized | 167.10 / 155.22 / 74.80 | 40.36% / 43.04% / 0.01% | 7.67% / 0.12% / 0.23% |
| 8w / G8 | Baseline / Single-Session / Optimized | 181.35 / 161.61 / 78.62 | 36.17% / 41.12% / 0.00% | 7.57% / 0.11% / 0.24% |

Comparing the `4 workers / GOMAXPROCS=4` client CPU flame graphs (roots at bottom; width represents share of that capture's sampled CPU time, not wall-clock latency; frames narrower than `0.1%` omitted):

- **Baseline flame graph (139.91 CPU sample seconds)**: dominated on the left by `NewTimerWheel.func1` / `insertTimerNode` / `insertSlot`, and in the middle by background GC scanning (`gcBgMarkWorker`).

![Baseline client CPU flame graph](/img/doc/seata-go-performance/04-baseline-flamegraph.png)

- **Optimized flame graph (57.24 CPU sample seconds)**: `TimerWheel` and `RandomLoadBalance` overhead disappear, leaving CPU time focused on network I/O syscalls and transaction execution paths.

![Optimized client CPU flame graph](/img/doc/seata-go-performance/05-optimized-flamegraph.png)

> Note: each diagnostic capture has a different total CPU sample weight, so normalized percentages should not be read directly as absolute CPU savings; `0.00%` means no samples were recorded within display precision rather than proving zero execution.

## How to Reproduce

Clone [Apache Seata-Go](https://github.com/apache/incubator-seata-go) (Go 1.20+) and start a reachable Seata Server, then run the commands below from the repository root.

### 1. Create a Client Configuration

Save a local `seatago.yml` (adjusting `127.0.0.1:8091` to your Seata Server address):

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

Export its absolute path:

```bash
export SEATA_GO_CONFIG_PATH=/absolute/path/to/seatago.yml
```

### 2. Run the Smoke Test and Load Test

Verify a single TCC transaction first:

```bash
go test -run '^TestTCCSmoke$' -count=1 -v -timeout 90s ./benchmark/tcc
```

Run a fixed-duration load test and write JSON output (ensure the output directory exists and use a unique file name per run):

```bash
mkdir -p results
go test -run '^TestTCCLoad$' -count=1 -v -timeout 5m ./benchmark/tcc -args \
  -tcc.load -tcc.concurrency=4 -tcc.gomaxprocs=4 \
  -tcc.warmup=10s -tcc.duration=30s -tcc.output="$PWD/results/tcc-c4-g4-r1.json"
```

Optional environment variables and flags:

- `SEATA_SERVER_VERSION`, `SEATA_SERVER_STORE_MODE`, `SEATA_SERVER_HEAP`, and `SEATA_BENCH_TOPOLOGY`: record server and topology metadata in the output JSON.
- `-tcc.payload-bytes`: attach an ASCII payload (when encoded messages exceed Getty's default 100 KiB frame limit, increase `seata.remoting.session.max-msg-len` and server frame/branch-data limits accordingly).

For standard Go benchmark output and allocation metrics:

```bash
go test -run '^$' -bench '^BenchmarkTCC$' -benchtime=10s -count=3 \
  -timeout 3m ./benchmark/tcc -args -tcc.concurrency=4 -tcc.gomaxprocs=4
```

## Limitations and Next Steps

### Boundaries

- **Workload scope**: one TCC branch per transaction, 0-byte payload, in-memory Try/Confirm counters, no business database, and batching/fence disabled. Results do not represent database-backed production throughput limits.
- **Shared host/VM topology**: client and server containers shared one host and Docker Desktop VM without per-container CPU caps or continuous thermal/frequency telemetry. Rotation mitigates order bias, but results do not model two physical machines or production network latency.
- **Sample size and applicability**: three repetitions per cell describe observed variation rather than statistical significance. The `RandomLoadBalance` single-connection fast path applies only when one active session exists; multi-session deployments continue using randomized selection.
- **Failed-run handling**: transaction count validation was never relaxed; an earlier baseline warm-up with a 1-callback Confirm mismatch was rejected and excluded, and earlier mixed-batch runs were replaced as complete matched three-version rotated units.

### Remaining Hotspots

With `TimerWheel` and `RandomLoadBalance` overhead removed, the optimized CPU profiles highlight follow-up optimization candidates:

- **Per-branch local IP lookup**: across the three optimized CPU profiles, `tcc.(*TCCServiceProxy).initActionContext` calling `gost/net.GetLocalIP` (via `net.Interfaces` / `syscall.NetlinkRIB`) accounted for **21.3%–25.2%** of sampled client CPU time (e.g., `12.21 s` out of `57.24 s` at `4w / G4`). Caching the local IP on the hot path is a strong candidate for further CPU and latency savings.
- **Multi-session load balancing and broader workloads**: removing per-request random-source creation for multi-session clusters and adding benchmark data for request batching, non-zero payloads, and multi-host deployments remain natural next steps.
