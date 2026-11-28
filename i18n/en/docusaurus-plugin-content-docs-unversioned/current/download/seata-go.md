---
title: Seata Go Download
keywords: [Seata, Seata-Go, Download]
description: Install and configure the Seata Go SDK to work with Seata Server
hide_table_of_contents: true
---

# Download

:::tip
Seata Go v2.1.0 is the current stable release, covering AT, TCC, SAGA, and XA modes with registry options for file, Nacos, and Etcd.
:::

## System Requirements

```mdx-code-block
<section class="full_width_table_section">
```

| Item              | Requirement / Notes                                                                  |
| ----------------- | ------------------------------------------------------------------------------------- |
| Go toolchain      | Go 1.20 or newer with modules enabled (`go env GOPATH` configured)                    |
| Seata Server      | Seata Server 2.5.0+ reachable from your services (HTTP/2 enabled by default in 2.5.0) |
| Registry / Config | File, Nacos, or Etcd v3 registry; optional config center via file or Nacos            |
| Database          | MySQL 5.7/8.0 for AT & XA; Oracle supported through go-ora (XA)                       |
| Operating system  | Linux, macOS, Windows (amd64/arm64)                                                   |

```mdx-code-block
</section>
```

## Stable Version

The source archive below is the official Apache Seata Go (incubating) release. Go Modules provides a convenient way to add the SDK to an application; the signed source archive remains available for independent release verification.

```mdx-code-block
<section class="full_width_table_section">
```

| Version | Source release                                                                                                                                                                                                                                                                                                                                                                                                                         | Release Notes                                                                        | Reference Docs        |
| ------- |--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------| ----------------------|
| 2.1.0 | [incubator-seata-go-v2.1.0-src.tar.gz](https://www.apache.org/dyn/closer.lua/incubator/seata/incubator-seata-go/v2.1.0/incubator-seata-go-v2.1.0-src.tar.gz?action=download) [ASC](https://downloads.apache.org/incubator/seata/incubator-seata-go/v2.1.0/incubator-seata-go-v2.1.0-src.tar.gz.asc) [SHA512](https://downloads.apache.org/incubator/seata/incubator-seata-go/v2.1.0/incubator-seata-go-v2.1.0-src.tar.gz.sha512) | [v2.1.0 changelog](https://github.com/apache/incubator-seata-go/releases/tag/v2.1.0) | [Samples & docs](https://github.com/apache/incubator-seata-go-samples) |

```mdx-code-block
</section>
```

1. For upgrade guidance, follow the project README and keep module dependencies in sync with Seata Server.
2. Older releases are available from the [Seata Go archive](https://archive.apache.org/dist/incubator/seata/incubator-seata-go/).

## Install via Go Modules
- (Optional) Pin a proxy for faster downloads: `go env -w GOPROXY=https://goproxy.cn,direct`.
- Add the SDK to your module: `go get seata.apache.org/seata-go/v2@v2.1.0` (records to `go.mod` / `go.sum`).
- Lock the dependency explicitly by keeping `require seata.apache.org/seata-go/v2 v2.1.0` and running `go mod tidy`.
- Verify dependency integrity before committing: `go list seata.apache.org/seata-go/v2/...`.

## Verify the releases

Verify the downloaded archive before using it. SHA-512 checksums detect incomplete or changed downloads; OpenPGP signatures verify that the archive was signed by the corresponding key. A checksum alone does not authenticate the publisher.

Download [KEYS](https://downloads.apache.org/incubator/seata/KEYS), the `.asc` signature and the `.sha512` checksum directly from the Apache distribution directory using the links above. KEYS contains public keys; it is not a signature file.

### Verify signatures

Import the public keys:

```bash
gpg --import KEYS
```

Run the command for each archive you downloaded:

```bash
gpg --verify incubator-seata-go-v2.1.0-src.tar.gz.asc incubator-seata-go-v2.1.0-src.tar.gz
```

A `Good signature` result verifies the signature against the imported key. Also confirm the signer's key fingerprint; importing KEYS does not by itself establish trust in a key. See the [ASF verification guide](https://www.apache.org/info/verification.html) for details.

### Verify checksums

Keep each archive and its `.sha512` file in the same directory, then run the matching command:

```bash
shasum -a 512 -c incubator-seata-go-v2.1.0-src.tar.gz.sha512
```

An `OK` result confirms that the archive matches the published checksum.

## Additional Resources
- Seata Go repository: [apache/incubator-seata-go](https://github.com/apache/incubator-seata-go)
- Go samples: [apache/incubator-seata-go-samples](https://github.com/apache/incubator-seata-go-samples)
- Configuration reference: `pkg/client/config.go`
- Transaction mode overview: [Seata documentation](/docs/overview/what-is-seata)
