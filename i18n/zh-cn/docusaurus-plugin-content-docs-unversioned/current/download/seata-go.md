---
title: Seata Go 下载
keywords: [Seata, Seata-Go, 下载]
description: 安装并配置 Seata Go SDK 以连接 Seata Server
hide_table_of_contents: true
---

# 下载

:::tip
Seata Go v2.1.0 是当前稳定版本，覆盖 AT、TCC、XA、SAGA 等模式，并支持 File、Nacos、Etcd 等注册/配置中心。
:::

## 系统要求

```mdx-code-block
<section class="full_width_table_section">
```

| 项目           | 要求 / 说明                                                                                |
| -------------- | ------------------------------------------------------------------------------------------- |
| Go 工具链      | Go 1.20 及以上，启用 Go Modules（确保 `go env GOPATH` 已配置）                              |
| Seata Server   | 可访问的 Seata Server 2.5.0+（2.5.0 起默认启用 HTTP/2 通道）                                |
| 注册 / 配置中心 | File、Nacos 或 Etcd v3；如需集中配置可同时使用 File / Nacos                               |
| 数据库         | MySQL 5.7/8.0（AT、XA）；Oracle 可通过 go-ora 驱动接入（XA）                                 |
| 操作系统       | Linux、macOS、Windows（amd64/arm64）                                                         |

```mdx-code-block
</section>
```

## 稳定版本

下方源码包是 Apache Seata Go（孵化中）的官方发行物。Go Modules 便于将 SDK 添加到应用中；如需独立核验发行内容，请使用带签名的源码包。

```mdx-code-block
<section class="full_width_table_section">
```

| 版本    | 官方源码发行包                                                                                                                                                                                                                                                                                                                                                                                                                                             | 发布说明                                                                            | 参考文档                                                                  |
|-------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------| -------------------------------------------------------------------------------- |
| 2.1.0 | [incubator-seata-go-v2.1.0-src.tar.gz](https://www.apache.org/dyn/closer.lua/incubator/seata/incubator-seata-go/v2.1.0/incubator-seata-go-v2.1.0-src.tar.gz?action=download) [ASC](https://downloads.apache.org/incubator/seata/incubator-seata-go/v2.1.0/incubator-seata-go-v2.1.0-src.tar.gz.asc) [SHA512](https://downloads.apache.org/incubator/seata/incubator-seata-go/v2.1.0/incubator-seata-go-v2.1.0-src.tar.gz.sha512) | [v2.1.0 更新日志](https://github.com/apache/incubator-seata-go/releases/tag/v2.1.0) | [参考示例](https://github.com/apache/incubator-seata-go-samples) |

```mdx-code-block
</section>
```

1. 升级时请参考仓库 README，并确保与 Seata Server 的版本依赖保持一致。
2. 历史版本可在 [Seata Go 存档站点](https://archive.apache.org/dist/incubator/seata/incubator-seata-go/) 获取。

## 通过 Go Modules 安装
- （可选）设置代理以提升下载速度：`go env -w GOPROXY=https://goproxy.cn,direct`。
- 引入 SDK：`go get seata.apache.org/seata-go/v2@v2.1.0`，依赖会写入 `go.mod` / `go.sum`。
- 在 `go.mod` 中保留 `require seata.apache.org/seata-go/v2 v2.1.0` 并执行 `go mod tidy`，锁定依赖版本。
- 提交前使用 `go list seata.apache.org/seata-go/v2/...` 确认依赖解析正常。


## 验证发布包

使用下载的包之前，请先进行验证。SHA-512 校验和用于检测下载内容是否完整或发生变化；OpenPGP 签名用于验证文件是否由对应密钥签署。仅校验和一致不能认证发布者身份。

请通过上方链接直接从 Apache 分发目录下载 [KEYS](https://downloads.apache.org/incubator/seata/KEYS)、`.asc` 签名文件和 `.sha512` 校验和文件。KEYS 包含公钥，本身不是签名文件。

### 验证签名

导入公钥：

```bash
gpg --import KEYS
```

对已下载的包执行对应命令：

```bash
gpg --verify incubator-seata-go-v2.1.0-src.tar.gz.asc incubator-seata-go-v2.1.0-src.tar.gz
```

`Good signature` 表示签名与已导入的密钥匹配。还应确认签署者的密钥指纹；导入 KEYS 本身并不代表已建立对密钥的信任。详见 [ASF 验证指南](https://www.apache.org/info/verification.html)。

### 验证校验和

将下载的包及其 `.sha512` 文件放在同一目录，执行对应命令：

```bash
shasum -a 512 -c incubator-seata-go-v2.1.0-src.tar.gz.sha512
```

输出 `OK` 表示下载内容与公布的校验和一致。

## 更多资源
- Seata Go 仓库：[apache/incubator-seata-go](https://github.com/apache/incubator-seata-go)
- Go 示例工程：[apache/incubator-seata-go-samples](https://github.com/apache/incubator-seata-go-samples)
- 配置项参考：`pkg/client/config.go`
- 事务模式与 FAQ：参见 [Seata 官方文档](/zh-cn/docs/overview/what-is-seata)
