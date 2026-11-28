---
title: Seata Java Download
keywords: [Seata, Seata-Server, Download]
description: Seata release version download
hide_table_of_contents: true
---

# Download

:::tip

2.6.0 latest version with a major upgrade! This update enforces MCP Server support for the Console, optimizing the netty protocol with simplified configuration, fixing yaml compatibility, enabling branch transaction consolidation for multi-data sources, and removing the @localTCC annotation in Saga mode.

:::

## System Requirements

:::note

The following system requirements are the minimum required to deploy Seata-Server: if your device does not meet these
requirements, you may not be able to deploy Seata-Server on your device.

:::

```mdx-code-block
<section class="full_width_table_section">
```

| Items                      | Requirements                                                                                                   |
| -------------------------- |----------------------------------------------------------------------------------------------------------------|
| Java Development Kit (JDK) | JDK 25 or higher                                                                                               |
| CPU                        | 1 core and above, supports 64-bit CPUs                                                                         |
| Memory                     | 2G and above                                                                                                   |
| Disk                       | No minimum requirement, requires specific adjustments based on logging, storage mode, and other configurations |
| Operating System           | 64-bit Linux, Mac OS X, Windows                                                                                |

```mdx-code-block
</section>
```

## Stable Version

The source archive is the official Apache Seata (incubating) release. The binary archive is provided as a convenience for users who do not build from source, without warranty. It is built from the corresponding source release and its dependencies. See the [ASF release policy](https://www.apache.org/legal/release-policy.html#compiled-packages).

```mdx-code-block
<section class="full_width_table_section">
```
### ASF Release
| Version | Source release                                                                                                                                                                                                                                                                                                                                                                               | Convenience binary                                                                                                                                                                                                                                                                                                                                                               | Release Notes                               | Reference Docs                              |
|---------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------|---------------------------------------------|
| 2.6.0   | [apache-seata-2.6.0-incubating-src.tar.gz](https://www.apache.org/dyn/closer.lua/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-src.tar.gz?action=download) [ASC](https://downloads.apache.org/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-src.tar.gz.asc) [SHA512](https://downloads.apache.org/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-src.tar.gz.sha512)<br/>                     | [apache-seata-2.6.0-incubating-bin.tar.gz](https://www.apache.org/dyn/closer.lua/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-bin.tar.gz?action=download)    [ASC](https://downloads.apache.org/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-bin.tar.gz.asc)  [SHA512](https://downloads.apache.org/incubator/seata/2.6.0/apache-seata-2.6.0-incubating-bin.tar.gz.sha512)<br/> | [2.6.0 Release Notes](https://github.com/apache/incubator-seata/releases/tag/v2.6.0) | [2.6.0 Quick Start](/docs/user/quickstart/) |

```mdx-code-block
</section>
```

1.  For version upgrade, please refer to the [upgrade guide](/docs/ops/upgrade)
2. For more release history downloads, please refer to [Release History](/release-history/seata-server)

[//]: # (## Snapshot Version)

[//]: # ()
[//]: # (```mdx-code-block)

[//]: # (<section class="full_width_table_section">)

[//]: # (```)

[//]: # ()
[//]: # (| Version | Convenience binary Link | Docker Image | CheckSum | Release Notes | Reference Docs | Is ASF Release |)

[//]: # (| ------- | ----------- | ------------ | -------- | ------------- | -------------- | -------------- |)

[//]: # ()
[//]: # (```mdx-code-block)

[//]: # (</section>)

[//]: # (```)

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
gpg --verify apache-seata-2.6.0-incubating-src.tar.gz.asc apache-seata-2.6.0-incubating-src.tar.gz
gpg --verify apache-seata-2.6.0-incubating-bin.tar.gz.asc apache-seata-2.6.0-incubating-bin.tar.gz
```

A `Good signature` result verifies the signature against the imported key. Also confirm the signer's key fingerprint; importing KEYS does not by itself establish trust in a key. See the [ASF verification guide](https://www.apache.org/info/verification.html) for details.

### Verify checksums

Keep each archive and its `.sha512` file in the same directory, then run the matching command:

```bash
shasum -a 512 -c apache-seata-2.6.0-incubating-src.tar.gz.sha512
shasum -a 512 -c apache-seata-2.6.0-incubating-bin.tar.gz.sha512
```

An `OK` result confirms that the archive matches the published checksum.
