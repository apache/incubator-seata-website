---
title: 报告安全问题
keywords: [Seata, developers]
description: 通过私有渠道报告尚未公开的 Seata 漏洞并协调披露。
toc_max_heading_level: 2
---

# 报告安全问题

<div className="developer-guide">

疑似尚未披露的安全漏洞应通过私有渠道报告，以便项目调查并协调修复。

:::warning 使用私有渠道
请发送邮件至 [private@seata.apache.org](mailto:private@seata.apache.org)。不要通过公开 Issue、PR、邮件列表或公开概念验证代码披露尚未公开的漏洞。
:::

## 准备报告

使用纯文本描述，每封邮件报告一个漏洞，并提供：

- 受影响的 Seata 版本、组件及相关配置。
- 预期行为与实际安全影响。
- 最小复现步骤，或可供团队安全运行的概念验证。
- 已知的触发条件、临时缓解措施或修复建议。

删除凭据、个人信息和生产数据。能够用文本说明时，不必附加截图或文档。后续信息请在同一私有邮件主题中补充。

## 协调调查与披露

项目会评估报告，并与报告者私下协作，验证问题及修复方案。需要修复时，按照 [ASF 漏洞处理流程](https://www.apache.org/security/#vulnerability-handling)协调版本发布与公开安全公告。披露时间取决于调查进展，本页不承诺固定的响应或发版期限。

如果无法联系项目，请按 [ASF 报告说明](https://www.apache.org/security/#reporting-a-vulnerability)联系 [security@apache.org](mailto:security@apache.org)。最新报告指引可从仓库的[安全策略](https://github.com/apache/incubator-seata/security/policy)进入。

## 查询公开信息或寻求帮助

已公开漏洞请查看 [Seata 安全公告](https://github.com/apache/incubator-seata/security/advisories)。普通缺陷和使用问题请使用 [Issue 选择页](https://github.com/apache/incubator-seata/issues/new/choose)或 [Q&A 讨论区](https://github.com/apache/incubator-seata/discussions/categories/q-a)，提交前请删除敏感信息。

</div>
