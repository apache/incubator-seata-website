---
title: Seata Java Download
keywords: [ Seata, Seata-Server, 下载 ]
description: Seata 发布版本下载
hide_table_of_contents: true
---

# 下载

:::tip

2.6.0 最新版本重磅升级！本次更新推出了Console端的MCP Server支持，优化了netty协议并简化配置，修复了yaml兼容性问题，实现了多数据源下同源分支事务的合并，并移除了Saga模式的@localTCC注解。

:::

## 系统要求

:::note

以下系统要求是部署 Seata-Server 的最低要求，如果您的设备不满足这些要求，您可能无法在设备上部署 Seata-Server。

:::

```mdx-code-block
<section class="full_width_table_section">
```

| 项目  | 要求                           |
|-----|------------------------------|
| JDK | JDK 25 或更高版本                 |
| CPU | 1 核及以上，支持 64 位的 CPU          |
| 内存  | 2G 及以上                       |
| 硬盘  | 无最小要求，需要根据日志、存储模式等配置具体调整     |
| 系统  | 64 位的 Linux、Mac OS X、Windows |

```mdx-code-block
</section>
```

## 稳定版

源码包是 Apache Seata（孵化中）的官方发行物。二进制包由对应版本的源码及其依赖构建，仅为不自行编译的用户提供便利，不提供任何保证。详见 [ASF 发布政策](https://www.apache.org/legal/release-policy.html#compiled-packages)。

```mdx-code-block
<section class="full_width_table_section">
```

### ASF 发布版本

| 版本号   | 官方源码包                                                                                                                                                                                                                                                                                                                                                                                      | 便利二进制下载                                                                                                                                                                                                                                                                                                                                                                                         | 发布说明                                                                                 | 参考文档                                        |
|-------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------|---------------------------------------------|
| 2.6.0 | [apache-seata-2.6.0-incubating-src.tar.gz](https://www.apache.org/dyn/closer.lua/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-src.tar.gz?action=download) [ASC](https://downloads.apache.org/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-src.tar.gz.asc) [SHA512](https://downloads.apache.org/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-src.tar.gz.sha512)<br/> | [apache-seata-2.6.0-incubating-bin.tar.gz](https://www.apache.org/dyn/closer.lua/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-bin.tar.gz?action=download)    [ASC](https://downloads.apache.org/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-bin.tar.gz.asc)  [SHA512](https://downloads.apache.org/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-bin.tar.gz.sha512)<br/> | [2.6.0 Release Notes](https://github.com/apache/incubator-seata/releases/tag/v2.6.0) | [2.6.0 Quick Start](/docs/user/quickstart/) |

1. 版本升级请参考[升级指南](/docs/ops/upgrade)
2. 更多历史版本下载，请参考[版本历史](/release-history/seata-server)

```mdx-code-block
</section>
```

[//]: # (## 快照版)

[//]: # ()

[//]: # (```mdx-code-block)

[//]: # (<section class="full_width_table_section">)

[//]: # (```)

[//]: # ()

[//]: # (| 版本号 | 便利二进制下载 | docker 镜像 | checksum | 发布说明 | 版本文档 | 是否 ASF 版本 |)

[//]: # (| ------ | ---------- | ----------- | -------- | -------- | -------- | ------------- |)

[//]: # ()

[//]: # (```mdx-code-block)

[//]: # (</section>)

[//]: # (```)

## 验证

使用下载的包之前，请先进行验证。SHA-512 校验和用于检测下载内容是否完整或发生变化；OpenPGP 签名用于验证文件是否由对应密钥签署。仅校验和一致不能认证发布者身份。

请通过上方链接直接从 Apache 分发目录下载 [KEYS](https://downloads.apache.org/incubator/seata/KEYS)、`.asc` 签名文件和 `.sha512` 校验和文件。KEYS 包含公钥，本身不是签名文件。

### 验证签名

导入公钥：

```bash
gpg --import KEYS
```

对已下载的包执行对应命令：

```bash
gpg --verify apache-seata-2.6.0-incubating-src.tar.gz.asc apache-seata-2.6.0-incubating-src.tar.gz
gpg --verify apache-seata-2.6.0-incubating-bin.tar.gz.asc apache-seata-2.6.0-incubating-bin.tar.gz
```

`Good signature` 表示签名与已导入的密钥匹配。还应确认签署者的密钥指纹；导入 KEYS 本身并不代表已建立对密钥的信任。详见 [ASF 验证指南](https://www.apache.org/info/verification.html)。

### 验证校验和

将下载的包及其 `.sha512` 文件放在同一目录，执行对应命令：

```bash
shasum -a 512 -c apache-seata-2.6.0-incubating-src.tar.gz.sha512
shasum -a 512 -c apache-seata-2.6.0-incubating-bin.tar.gz.sha512
```

输出 `OK` 表示下载内容与公布的校验和一致。
