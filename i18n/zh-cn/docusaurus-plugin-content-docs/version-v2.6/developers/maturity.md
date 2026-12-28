---
title: 成熟度评估
keywords: [Seata, developers]
description: 按 Apache 项目成熟度模型的 38 项标准核对证据与待办事项。
toc_max_heading_level: 2
---

# 成熟度评估

<div className="developer-guide">

本页依据 [Apache 项目成熟度模型](https://community.apache.org/apache-way/apache-project-maturity-model.html)，整理 Apache Seata™ (incubating) 的评估证据与核对事项。这是社区自评材料，不是毕业决定或合规认证。

:::note 如何阅读
每一项说明可检查的证据及其边界。流程文档不能证明每次发布或决策都已遵循流程。开展评估时应补充有日期的记录与待办事项，不要将以下条目视为全部“通过”的结论。
:::

下方标题是对模型条目的概述，完整要求以官方模型为准。更新建议请在 [dev@seata.apache.org](mailto:dev@seata.apache.org) 讨论，仅使用适合公开披露的信息。

## 代码

### CD10 · 开源分发

[主仓库](https://github.com/apache/incubator-seata)公开源码与许可。应逐个检查分发组件，不能推断所有关联仓库的内容都相同。

### CD20 · 源码可发现性

[贡献指南](guide_dev.md)关联 Java 仓库，[网站指南](committer-guide/website-guide_dev.md)说明文档源码位置。

### CD30 · 构建可复现性

[构建说明](https://github.com/apache/incubator-seata/blob/2.x/BUILDING.md)列出前置条件。评估具体版本时，应记录干净环境的构建结果、提交号及工具版本。

### CD40 · 发布历史

使用 [Git 标签与历史](https://github.com/apache/incubator-seata/tags)定位版本，并核对被评估的源码包与所记录提交的一致性。

### CD50 · 贡献来源

结合提交、PR 历史及 [Committer 入门流程](committer-guide/new-committer_dev.md)检查来源。仓库托管方式本身不能证明每个导入文件的来源。

## 许可与版权

### LC10 · 发行许可

按 [ASF 发布政策](https://www.apache.org/legal/release-policy.html)检查每个源码包的 `LICENSE`、`NOTICE` 与适用文件头；仅凭仓库许可不能证明发行包符合要求。Seata `2.7.0` 与 Seata Go `2.2.0` 的带日期核查记录（含第三方文件头与许可修复及 CI 检查）见[发布与许可证据及其范围](#发布与许可证据及其范围)。

### LC20 · 依赖许可限制

依据 [ASF 第三方许可指南](https://www.apache.org/legal/resolved.html)审查必需与捆绑依赖。自动化检查（如 SkyWalking-Eyes `dependency` 检查、Seata `2.7.0` 二进制包许可校验，以及 Seata Go `2.2.0` 修复后的依赖检查退出码透传）见[发布与许可证据及其范围](#发布与许可证据及其范围)；依赖清单与自动化检查只是起点，不能替代每次发版时对新增及传递依赖的逐版人工复核。

### LC30 · 依赖的开源属性

每次评估均应记录捆绑依赖的版本、上游源码及选用许可，并覆盖传递依赖。近期合规修复（例如 Seata `2.7.0` 补全 `normalize.css-MIT` 与捆绑字体许可、将 `CDDL+GPL-1.1` 替换为 `CDDL-1.1`，以及 Seata Go `2.2.0` 补齐 Go BSD 与 GitHub MIT 归属）与尚存的核查边界见[发布与许可证据及其范围](#发布与许可证据及其范围)。

### LC40 · 贡献者协议

[ICLA 流程](committer-guide/new-committer_dev.md#2-提交-icla)要求在授予提交权限前完成协议备案。截至 2026-12-28，[孵化项目名册](https://whimsy.apache.org/roster/ppmc/seata)中的 ASF LDAP `seata` 组列出 49 名 Committers；应由有权限的维护者核对协议记录，不公开签署文件或个人数据。孵化状态页尚待补录的 SGA 与 IP clearance 日期见[发布与许可证据及其范围](#发布与许可证据及其范围)。

### LC50 · 权属与声明

逐个检查发行包的 `LICENSE`、`NOTICE` 与第三方归属说明，保留适当的上游声明，不应将第三方文件头一律替换为 ASF 文件头。`v2.7.0` 与 `v2.2.0` 的 `NOTICE` 核查（`Copyright 2023-2026 The Apache Software Foundation`）以及 Seata Go `2.2.0` RC1–RC3 归属修复与待回合跟进事项见[发布与许可证据及其范围](#发布与许可证据及其范围)。

## 版本发布

### RE10 · 源码发布

[Seata](https://seata.apache.org/download/seata-server/) 与 [Seata Go](https://seata.apache.org/download/seata-go/) 官方下载页均将正式源码发布置顶并提供归档链接。孵化期 10 次源码发布（Seata `2.1.0–2.7.0` 与 Seata Go `2.0.0–2.2.0`）、对应归档目录以及 `downloads.apache.org` 与 `archive.apache.org` 待清理目录见[发布与许可证据及其范围](#发布与许可证据及其范围)。

### RE20 · 发布批准

孵化项目需要同时完成 `dev@` 社区投票与 `general@incubator` 上的 IPMC 批准，两个阶段的门槛见[发布指南](release-guide/release-guide_dev.md)。10 次孵化期发布的 `dev@` 与 `general@` 投票结果邮件链接（含 Seata Go `2.2.0` 在 RC3 通过前撤回 RC1 与 RC2 的记录）见[发布与许可证据及其范围](#发布与许可证据及其范围)。

### RE30 · 完整性与签名

归档发布随源码包提供分离签名 `.asc`、`.sha512` 校验和以及 [KEYS 签名密钥文件](https://downloads.apache.org/incubator/seata/KEYS)，两个下载页也提供 `gpg` 与 `shasum` 校验命令。评估具体制品时仍应亲自验证校验和、分离签名及签名密钥指纹，不应仅凭文件名推断，带日期的核查记录见[发布与许可证据及其范围](#发布与许可证据及其范围)。

### RE40 · 便利二进制包

源码包是 Apache 正式发行内容，可随附不作单独保证的便利二进制包或 Go Modules。[Seata](https://seata.apache.org/download/seata-server/) 与 [Seata Go](https://seata.apache.org/download/seata-go/) 下载页均将官方源码下载与便利二进制包或 Go Modules 明确区分；[发布检查清单](release-guide/release-guide_dev.md#3-验证候选版本)及 Seata `2.7.0` 新增的干净源码重编与二进制包许可检查见[发布与许可证据及其范围](#发布与许可证据及其范围)。

### RE50 · 发布流程文档

[发布指南](release-guide/release-guide_dev.md)涵盖候选版本准备、验证、投票与公开发布，孵化期 10 次发布已由 10 位不同的 Release Manager 轮换完成。执行前仍应按目标发布分支核对命令；当前 `release-guide_dev.md` 主要覆盖 Java 仓库，Seata Go 发版操作细节待后续补充或互链，详见[发布与许可证据及其范围](#发布与许可证据及其范围)。

## 质量

### QU10 · 如实说明质量

公开说明模块成熟度、已知限制与验证范围。[测试指南](contributor-guide/test-coverage-guide_dev.md)帮助记录可复现的证据；应检查实际 CI 要求，不能仅凭覆盖率推断整体质量。

### QU20 · 安全处理

[安全报告指南](contributor-guide/reporting-security-issues_dev.md)说明私有报告流程。评估公开公告与修复记录时，不应披露保密报告。

### QU30 · 私有安全渠道

[安全报告指南](contributor-guide/reporting-security-issues_dev.md)提供私有联系地址及响应、披露流程。应确认联系方式容易发现且持续维护，并保护保密报告。

### QU40 · 兼容性管理

应检查具体客户端与服务端版本、事务模式的升级说明和测试，不能无证据地承诺所有版本的协议、数据或 API 均兼容。

### QU50 · 响应能力

选取注明时间范围的 [Issue 和 PR](https://github.com/apache/incubator-seata/issues)样本，包含未解决事项。活动总量本身不能证明响应质量或及时性。

## 社区

### CO10 · 公开信息

[项目首页](https://seata.apache.org/)关联文档和社区资源，应检查新参与者所需的访问路径。

### CO20 · 开放参与

[新贡献者向导](contributor-guide/new-contributor-guide_dev.md)欢迎开放参与，评估时还应观察实际入门过程与互动。

### CO30 · 多样化贡献

贡献指南认可文档、翻译、测试、支持及建设性评审。评估社区健康度时，应纳入代码之外的实例。

### CO40 · 贡献与认可

结合有日期的公开任命公告及[名册](https://whimsy.apache.org/roster/ppmc/seata)评估成长，避免无日期的成员数字或晋升指标。

### CO50 · 承担责任的路径

[Committer](ppmc-guide/nominate-committer_dev.md) 与 [PPMC](ppmc-guide/nominate-ppmc_dev.md) 提名指南说明不同角色，人事讨论保持私密。

### CO60 · 共识

依据决策类型应用 [ASF 投票指南](https://www.apache.org/foundation/voting.html)。讨论也可以形成共识，并非每个决定都必须正式投票。

### CO70 · 用户支持

检查公开开发邮件列表及 [Q&A 讨论区](https://github.com/apache/incubator-seata/discussions/categories/q-a)，记录有日期的有效回复与待解决问题。

## 决策共识

### CS10 · 可识别的决策参与者

[团队页](team/team.md)关联孵化项目名册，并说明 Committer、PPMC 成员及 IPMC 监督的区别。

### CS20 · 决策记录

技术决策应留在公开渠道，保密人事及安全事项私下处理。应检查决策记录，不能将同一个投票门槛套用于所有决策。

### CS30 · 投票规则

[ASF 投票规则](https://www.apache.org/foundation/voting.html)、[发布指南](release-guide/release-guide_dev.md)与人事指南分别说明不同决策流程。

### CS40 · 正确使用否决权

依据 ASF 规则，代码否决需要技术理由，发布投票不采用否决机制。应评估实际决策记录，不应直接断言从未发生过否决。

### CS50 · 异步参与

会议或即时聊天中影响项目的重要讨论应在公开开发列表总结，让其他时区的参与者也能加入，同时遵守人事与安全保密要求。

## 独立性

### IN10 · 组织独立性

通过有日期、可公开的证据评估活跃决策者的多样性与具体决策。未经核实的雇主占比不能证明独立性。

### IN20 · 个人身份参与

贡献者以个人身份参与社区。应评估公开决策行为，组织归属本身不能证明或否定独立判断。

## 商标与品牌

### TB10 · 一致的品牌使用

按 [ASF 品牌政策](https://www.apache.org/foundation/marks/pmcs.html)与[孵化器品牌指南](https://incubator.apache.org/guides/branding.html)检查项目控制的页面与公告。

### TB20 · 项目域名

主站是 [seata.apache.org](https://seata.apache.org/)。其他域名需要单独的 ASF 所有权或转移记录，重定向不能证明权属。

### TB30 · 商标权利

名称检索与商标转移证据应分开。下方有日期的说明记录 SEATA 商标转移，不将其范围延伸至未列明的资产或司法辖区。

### TB40 · 品牌监测

遵循 [ASF 商标问题报告流程](https://www.apache.org/foundation/marks/reporting.html)，保留有日期且可公开的观察与跟进记录。政策链接本身不能证明已经实施监测。

## 发布与许可证据及其范围

证据核查日期：2026-12-28。

### 孵化期发布与 Release Manager 轮换

- **归档目录与签名密钥：** [Seata 归档目录](https://archive.apache.org/dist/incubator/seata/)、[Seata Go 归档目录](https://archive.apache.org/dist/incubator/seata/incubator-seata-go/)与 [KEYS 签名密钥](https://downloads.apache.org/incubator/seata/KEYS)。
- **发布矩阵：** 两个仓库共完成 10 次孵化期正式发布（Seata `2.1.0–2.7.0` 共 7 次，Seata Go `2.0.0–2.2.0` 共 3 次），均含源码包、`.asc`、`.sha512` 并对应 Git tag，由 10 位不同的 Release Manager 完成：

| Release | Date (`general@` result / announce) | Release Manager | `dev@` result | `general@` result |
| --- | --- | --- | --- | --- |
| Seata `2.1.0` | 2024-08-31 | Min Ji (`jimin`) | [dev@ 结果](https://lists.apache.org/thread/ybo9c5hrx2h2glg2bdgs3t22xg734y7r) | [general@ 结果](https://lists.apache.org/thread/z8jkdjjworfncmvytkpw4h6vngc267o6) |
| Seata `2.2.0` | 2024-10-10 | Jianbin Chen (`jianbin`) | [dev@ 结果](https://lists.apache.org/thread/pd2l3vrf7bxgl6nnhovt5z2d77f3m0sl) | [general@ 结果](https://lists.apache.org/thread/pgqrf4qcy9pldvjfjv4dhxwnrdpvqykd) |
| Seata `2.3.0` | 2025-03-18 | Te Wang (`yixia`) | [dev@ 结果](https://lists.apache.org/thread/yc16ch0s99yfvhb7xvvw6d0gmjdh0r1j) | [general@ 结果](https://lists.apache.org/thread/gjrsqwymkqnnmb0zs67pvn6zddhlhkxo) |
| Seata `2.4.0` | 2025-06-27 | Zhengtao Zhong (`jsbxyyx`) | [dev@ 结果](https://lists.apache.org/thread/qj26l6fdw4d30txycz5nyz2dsqohyd0h) | [general@ 结果](https://lists.apache.org/thread/gqc5wqwbl7obgrxf6fdb1gplwxgf6hw9) |
| Seata `2.5.0` | 2025-08-01 | Jingliu Xiong (`xjlgod`) | [dev@ 结果](https://lists.apache.org/thread/508srd74ylktff11od75snog7oyry9ds) | [general@ 结果](https://lists.apache.org/thread/fqyckn09y0rn3ztyk460m7j06ogbbvg9) |
| Seata Go `2.0.0` | 2025-09-24 | Feng Zhang (`zfeng`) | [dev@ 结果](https://lists.apache.org/thread/zg3l67p09nrrllcy4t3oq77zwohrwklw) | [general@ 结果](https://lists.apache.org/thread/pl0p8w41xv3pll9451clqmdj8jyrry8g) |
| Seata `2.6.0` | 2026-02-10 | Jiawei Zhang (`zhangjiawei`) | [dev@ 结果](https://lists.apache.org/thread/h6vmv8n4rnzfgwyndfjx3kc5sg0zdld7) | [general@ 结果](https://lists.apache.org/thread/28n9jxdph0x8wkj4vh7xmw7kxgopozl7) |
| Seata Go `2.1.0` | 2026-03-10 | Xiaofeng Lv (`lxfeng`) | [dev@ 结果](https://lists.apache.org/thread/s3hno7svrfobcoz5zzpowjbqr4kkcl8m) | [general@ 结果](https://lists.apache.org/thread/xs3kjyxm5l53nl66r56o4p5dz5p15hpx) |
| Seata `2.7.0` | 2026-12-13（[2026-12-17 发布公告](https://lists.apache.org/thread/91kofs60t3tnts80ofjvk8w10xfp71yx)） | Minghua Xie (`minghua`) | [dev@ 结果](https://lists.apache.org/thread/mb2jxh6pwh6rmok7gf4v4cwwzoqdk9z6) | [general@ 结果](https://lists.apache.org/thread/65nkrxbb613dq4noyw1wktrq1t1c1s9w) |
| Seata Go `2.2.0` | 2026-12-26（[发布公告](https://lists.apache.org/thread/5fjccq5bvkprqyjw190mw43ng5dp6j5c)） | Tun Guo / FinnTew (`tew`) | [dev@ 结果](https://lists.apache.org/thread/nsg8z6nmyqxmtqf3nf0qt2g99rp9z0rt) | [general@ 结果](https://lists.apache.org/thread/f2gpdrtqp3rfx6cy3k8jhywvd3wqvsot) |

### Seata Go `2.2.0` RC1–RC3 归属修复与后续 CI 检查闭环

- **RC1：** [incubator-seata-go#1210](https://github.com/apache/incubator-seata-go/pull/1210) 补入 Go BSD 全文；RC1 [dev@ 投票](https://lists.apache.org/thread/b8vql7t2dm7g739cz1k7pfjt2wm2mcbd)于 2026-12-05 撤回（[撤回邮件](https://lists.apache.org/thread/s85wzn705rztpwq860pm7y6v30fp7j19)）。随后合入：
  - [incubator-seata-go#1240](https://github.com/apache/incubator-seata-go/pull/1240)：将 `NOTICE` 年份更新至 2026。
  - [incubator-seata-go#1241](https://github.com/apache/incubator-seata-go/pull/1241)：恢复 `pkg/datasource/sql/util/{convert,ctxutil,sql}.go` 的 Go Authors BSD 头、纠正 `lockkey.go` 归属、移除 `.github` 宽泛豁免、新增 `.licenserc-go-bsd.yaml` CI 检查并修复依赖检查退出码透传。
  - [incubator-seata-go#1244](https://github.com/apache/incubator-seata-go/pull/1244)：保留 `codeql.yml` 的 GitHub MIT 许可。
- **RC2：** 通过 [dev@ 投票](https://lists.apache.org/thread/rks54z6k037kbgc52n2rz3wpdhk674yw)后送审 [general@](https://lists.apache.org/thread/l86g39wchqo7zh1jgto8qygtxllgf3t0)；2026-12-10 IPMC 评审指出 `pkg/util/convert/convert.go` 归属问题（[评审意见](https://lists.apache.org/thread/16wwwrdzoq6nso51mzx5brspxtkvnhko)），并提醒 `KEYS` 应使用 `downloads.apache.org`（[KEYS 提醒](https://lists.apache.org/thread/993ylw2m5vkqpwzo5376xcd0ft2wnyh4)）；Release Manager 于当日撤回 RC2（[撤回邮件](https://lists.apache.org/thread/rsjw46lfdgmjtw2y3w5kcqb2y3h4gdp6)）。
- **RC3：** 2026-12-11 [incubator-seata-go#1259](https://github.com/apache/incubator-seata-go/pull/1259) 在 `2.2.0-release` 分支恢复 `pkg/util/convert/convert.go` 的 Go Authors BSD 头、更新 `LICENSE` 并纳入 `.licenserc-go-bsd.yaml`；RC3 经 `dev@` 多人独立验包（3 binding + 3 non-binding，[dev@ 结果](https://lists.apache.org/thread/nsg8z6nmyqxmtqf3nf0qt2g99rp9z0rt)）并获 `general@` 3 IPMC binding `+1` 通过（[general@ 结果](https://lists.apache.org/thread/f2gpdrtqp3rfx6cy3k8jhywvd3wqvsot)），于 2026-12-26 发布（[发布公告](https://lists.apache.org/thread/5fjccq5bvkprqyjw190mw43ng5dp6j5c)）。

### Seata `2.7.0` 发布与合规检查闭环

- [incubator-seata#8336](https://github.com/apache/incubator-seata/pull/8336)：清理 `.licenserc.yaml` 排除注释并将 `README.md` 的 `LICENSE` 链接改为相对路径。
- [incubator-seata#8338](https://github.com/apache/incubator-seata/pull/8338)：补全捆绑字体许可并修复发布组装合规。
- [incubator-seata#8378](https://github.com/apache/incubator-seata/pull/8378)：将 `2.7.0` 合规修复（如 `normalize.css-MIT`、ANTLR MySQL grammar `META-INF/LICENSE`、`PathMap.js` Snap.svg 归属、将 `CDDL+GPL-1.1` 替换为 `CDDL-1.1`）合入 `2.x`。
- [incubator-seata#8374](https://github.com/apache/incubator-seata/pull/8374) 与 [incubator-seata#8395](https://github.com/apache/incubator-seata/pull/8395)：新增 `.github/workflows/source-archive-build.yml` 与 `script/release/verify_binary_licenses.py`，在 CI 中从干净源码包离线重编并校验二进制包法律文件，配合 `.github/workflows/license-checker.yaml`（SkyWalking-Eyes `header` 与 `dependency` 检查）。

### 下载页、ICLA 与版权声明

- **官方下载页：** [seata.apache.org/download/seata-server/](https://seata.apache.org/download/seata-server/)（经 [incubator-seata-website#1152](https://github.com/apache/incubator-seata-website/pull/1152) 更新至 `2.7.0`）与 [seata.apache.org/download/seata-go/](https://seata.apache.org/download/seata-go/)（经 [incubator-seata-website#1153](https://github.com/apache/incubator-seata-website/pull/1153) 更新至 `2.2.0`）均置顶官方源码发布，明确区分便利二进制包 / Go Modules，提供 `closer.lua`、`.asc`/`.sha512`、`KEYS` 与 `gpg`/`shasum` 校验命令。
- **ICLA 与名册：** ASF LDAP `seata` 组截至 2026-12-28 在[孵化项目名册](https://whimsy.apache.org/roster/ppmc/seata)列出 49 名 Committers；不公开个人数据或签署文件。
- **版权声明：** `v2.7.0` 与 `v2.2.0` 的 `NOTICE` 均为 `Copyright 2023-2026 The Apache Software Foundation`，并保留上游归属说明。

### 证据范围与待跟进项

- **Seata Go `master` 回合与历史归档：** [incubator-seata-go#1284](https://github.com/apache/incubator-seata-go/pull/1284)（将 `#1259` 回合到 `master`）截至 2026-12-28 仍为 OPEN；历史 `2.0.0` 与 `2.1.0` 归档仍含修复前文件，`v2.2.0` 已修正。
- **分发与归档目录清理：** `downloads.apache.org/incubator/seata/` 截至 2026-12-28 仍保留上一版本 `2.6.0/` 与 `incubator-seata-go/v2.1.0/`（旧文件名 `incubator-seata-go-v2.1.0-src.tar.gz`，已在 `v2.2.0` 规范化），`archive.apache.org/dist/incubator/seata/incubator-seata-go/2.0.0/` 残留历史子目录 `2.0.0-RC1/`；若旧分支不再维护，建议后续清理 `downloads` 仅留 `archive`。
- **孵化状态页更新：** [孵化状态页](https://incubator.apache.org/projects/seata.html)截至 2026-12-28 的 News 停留在 `2025-08-17`（待补 5 次发布与近期新成员），且 Copyright / Verify distribution rights / Committers 行仍为空（`-`）；SGA 与 IP clearance 完成日期需由 PPMC 与导师补录。
- **复核与文档边界：** CI 依赖许可检查与构建清单不能替代每次发版时对新增及传递依赖的逐版人工复核；官网 `release-guide_dev.md` 主要覆盖 Java 仓库，Seata Go 发版操作细节待后续补充或互链。

## 品牌证据及其范围

证据核查日期：2026-11-29。

- **名称检索：** [PODLINGNAMESEARCH-242](https://issues.apache.org/jira/browse/PODLINGNAMESEARCH-242)状态为已解决，解决结果为 Fixed。这是名称适用性记录，不是商标转让文件。
- **SEATA 商标转让：** [2026-10-21 董事会纪要中的品牌管理报告](https://www.apache.org/foundation/board/minutes/2026/board_minutes_2026_10_21.html#attachment-1)记录了转让已完成。这更新了 [2026-08-19 Seata 报告](https://www.apache.org/foundation/board/minutes/2026/board_minutes_2026_08_19.html)中尚未完成的转让状态，也可查阅[十月纪要的公开文本](https://www.apache.org/foundation/records/minutes/2026/board_minutes_2026_10_21.txt)。
- **仍需说明的范围：** 董事会记录未逐项列出注册号、司法辖区、标识版权或其他品牌资产。如果评估涵盖这些资产，应关联对应的 ASF 确认，不应将 SEATA 商标的记录扩大解释为涵盖全部资产。
- **其他域名：** 记录域名、用途和 ASF 所有权或转移确认。跳转到 Apache 官网的 HTTP 重定向不能证明域名归属。

这些证据应与商标使用政策、软件 LICENSE/NOTICE 文件分别保留。
记录变化时更新带日期的来源，并与 PPMC、导师及 ASF 品牌管理团队协调。
只公开获准披露的信息，不公开签署文件或保密通信。
发现疑似误用时，保留网址、观察日期和上下文，并遵循 [ASF 报告流程](https://www.apache.org/foundation/marks/reporting.html)。

</div>
