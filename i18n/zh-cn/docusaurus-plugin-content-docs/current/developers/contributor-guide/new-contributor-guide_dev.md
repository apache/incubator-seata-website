---
title: 新贡献者向导
keywords: [Seata, developers]
description: 从问题报告、提交改动与参与评审开始贡献 Apache Seata。
toc_max_heading_level: 2
---

# 新贡献者向导

<div className="developer-guide">

:::tip 选择起点
首次参与可按以下步骤开始。构建与 PR 细节见[为 Seata 贡献](../guide_dev.md)，文档改动请使用[网站指南](../committer-guide/website-guide_dev.md)。
:::

任何人都可以为 Apache Seata™ (incubating) 贡献力量。代码、文档、翻译、问题复现、测试、用户答疑和建设性的评审都能帮助社区。

## 参与讨论

发送邮件到 [dev-subscribe@seata.apache.org](mailto:dev-subscribe@seata.apache.org)，按确认邮件中的说明完成订阅。
历史讨论可在[公开开发邮件归档](https://lists.apache.org/list.html?dev@seata.apache.org)中阅读。
如需取消订阅，发送邮件到 [dev-unsubscribe@seata.apache.org](mailto:dev-unsubscribe@seata.apache.org)。

## 报告问题或提出改进

先搜索已有的 [Issue](https://github.com/apache/incubator-seata/issues) 和 [PR](https://github.com/apache/incubator-seata/pulls)。
报告缺陷或提出功能需求时，使用 [Issue 选择页](https://github.com/apache/incubator-seata/issues/new/choose)；使用问题请到
[Q&A 讨论区](https://github.com/apache/incubator-seata/discussions/categories/q-a)。缺陷报告应包含版本、环境、实际与预期行为以及复现步骤，并去除凭据和私有数据。

疑似安全漏洞请按照[安全策略](https://github.com/apache/incubator-seata/security/policy)私下报告，不要创建公开 Issue。
重大设计改动请在 `dev@seata.apache.org` 讨论，并在 Issue 或 PR 中关联讨论链接。

## 提交 PR

当前 Java 开发分支是 `2.x`。开始前请核对目标仓库的默认分支和贡献指南；Seata 其他仓库可能使用不同分支。
在已克隆的个人 fork 中确保工作区干净，首次配置上游远程，然后创建工作分支：

```sh
git remote add upstream https://github.com/apache/incubator-seata.git
git fetch upstream
git switch -c your_awesome_patch upstream/2.x
# 修改并提交变更。
git push -u origin your_awesome_patch
```

向 `apache/incubator-seata:2.x` 提交 PR，并遵循当前的
[贡献指南](https://github.com/apache/incubator-seata/blob/2.x/CONTRIBUTING_CN.md)、
[构建说明](https://github.com/apache/incubator-seata/blob/2.x/BUILDING.md)和
[PR 检查清单](https://github.com/apache/incubator-seata/blob/2.x/.github/PULL_REQUEST_TEMPLATE.md)。
关联 Issue，说明行为变化，提供验证命令与结果。保持改动聚焦，并按要求填写中英文变更记录。

## 参与 PR 评审

阅读补丁、复现问题、运行测试和提供有效反馈不需要提交权限。
可以从自己熟悉领域的[开放 PR](https://github.com/apache/incubator-seata/pulls)开始：

1. 阅读关联 Issue 和设计讨论，确认受影响的行为与兼容性风险。
2. 核对当前提交，在验证结果中记录提交号、环境、命令和结果。
3. 在 PR 上给出具体反馈，区分阻塞正确性的问题、建议和疑问。
4. 说明已检查和未验证的范围，并在作者更新补丁后复核相关反馈。

评审可以只覆盖一个明确范围，验证文档步骤或提供复现同样有价值。
参与评审不等于获得合并权限，也不能替代仓库要求的审批和检查。
如果无法继续，请留下交接说明，列出已完成的工作及需要其他评审者协助的部分。
PR 等待关注时，可以在 `dev@seata.apache.org` 提供链接和简短的待评审事项说明。

## 承担更多责任

持续、有帮助的贡献能够建立社区信任，代码之外的贡献也同样重要。
[Committer 提名指南](../ppmc-guide/nominate-committer_dev.md)和
[PPMC 提名指南](../ppmc-guide/nominate-ppmc_dev.md)介绍了提名流程。
晋升并非由 PR 数量自动触发。人事讨论应在私有邮件列表开展；公开贡献与建设性的协作为社区考虑提名提供依据。

</div>
