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

按 [ASF 发布政策](https://www.apache.org/legal/release-policy.html)检查实际源码包的 LICENSE 与适用的文件头。仓库许可不能单独证明发行包符合要求。

### LC20 · 依赖许可限制

依据 [ASF 第三方许可指南](https://www.apache.org/legal/resolved.html)审查必需与捆绑依赖。依赖清单只是起点，不等于许可兼容性结论。

### LC30 · 依赖的开源属性

记录被评估依赖的版本、上游源码及选用许可，同时检查捆绑的传递依赖。

### LC40 · 贡献者协议

[ICLA 流程](committer-guide/new-committer_dev.md#2-提交-icla)要求在授予提交权限前完成协议。应由有权限的维护者核对记录，不公开签署文件或个人数据。

### LC50 · 权属与声明

逐个检查发行包的 LICENSE、NOTICE 与第三方归属说明，保留适当的上游声明，不应将第三方文件头一律替换为 ASF 文件头。

## 版本发布

### RE10 · 源码发布

[下载页](https://seata.apache.org/download/seata-server/)提供发行制品链接。评估时应检查相应版本源码包的格式与内容。

### RE20 · 发布批准

孵化项目需要社区投票与 IPMC 批准。每次发布都应关联实际投票及结果邮件；两个阶段的门槛见[发布指南](release-guide/release-guide_dev.md)。

### RE30 · 完整性与签名

对下载的制品验证 SHA-512 校验和及分离签名，并独立核对签名密钥指纹。记录实际结果，不应仅凭文件名推断。

### RE40 · 便利二进制包

源码包是 Apache 正式发行内容；可随附不作单独保证的便利二进制包。按[发布检查清单](release-guide/release-guide_dev.md#3-验证候选版本)验证二进制来源与捆绑许可，并在下载入口清楚区分。

### RE50 · 发布流程文档

[发布指南](release-guide/release-guide_dev.md)涵盖候选版本准备、验证、投票与公开发布。执行前应按目标发布分支核对命令。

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

## 品牌证据及其范围

证据核查日期：2026-11-29。

- **名称检索：** [PODLINGNAMESEARCH-242](https://issues.apache.org/jira/browse/PODLINGNAMESEARCH-242)状态为已解决，解决结果为 Fixed。这是名称适用性记录，不是商标转让文件。
- **SEATA 商标转让：** [2026-10-21 董事会纪要中的品牌管理报告](https://www.apache.org/foundation/board/minutes/2026/board_minutes_2026_10_21.html#attachment-1)记录了转让已完成。这更新了 [2026-08-19 Seata 报告](https://www.apache.org/foundation/board/minutes/2026/board_minutes_2026_08_19.html)中尚未完成的转让状态，也可查阅[十月纪要的公开文本](https://www.apache.org/foundation/records/minutes/2026/board_minutes_2026_10_21.txt)。 随后的 [2026 年 11 月孵化报告](https://cwiki.apache.org/confluence/spaces/INCUBATOR/pages/462816298/November2026)仍将既有商标的转让列为未完成事项。在毕业提案中引用转让结论前，PPMC 和导师应与 ASF 品牌管理团队核对两份记录涉及的范围，并在此链接公开说明。
- **仍需说明的范围：** 董事会记录未逐项列出注册号、司法辖区、标识版权或其他品牌资产。如果评估涵盖这些资产，应关联对应的 ASF 确认，不应将 SEATA 商标的记录扩大解释为涵盖全部资产。
- **其他域名：** 记录域名、用途和 ASF 所有权或转移确认。跳转到 Apache 官网的 HTTP 重定向不能证明域名归属。

这些证据应与商标使用政策、软件 LICENSE/NOTICE 文件分别保留。
记录变化时更新带日期的来源，并与 PPMC、导师及 ASF 品牌管理团队协调。
只公开获准披露的信息，不公开签署文件或保密通信。
发现疑似误用时，保留网址、观察日期和上下文，并遵循 [ASF 报告流程](https://www.apache.org/foundation/marks/reporting.html)。

</div>
