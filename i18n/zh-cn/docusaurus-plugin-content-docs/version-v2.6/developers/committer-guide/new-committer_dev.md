---
title: 新 Committer 指南
keywords: [Seata, developers]
description: 接受 Seata Committer 邀请后完成 ICLA、账号和仓库权限配置。
toc_max_heading_level: 2
---

# 新 Committer 指南

<div className="developer-guide">

接受 Apache Seata™ (incubating) PPMC 的 Committer 邀请后，请与提名人一起完成以下步骤。Committer 权限不会自动赋予 PPMC 成员身份。

## 1. 确认接受邀请

回复私有邀请邮件，并保留 PPMC 收件人。也可以私下谢绝邀请，继续以原有方式参与贡献。不要将人事讨论转发至公开渠道。

## 2. 提交 ICLA

授予提交权限之前，必须完成个人贡献者许可协议（ICLA）的归档。如果已有 ASF 账号或已归档的 ICLA，请告知提名人，以便使用已有记录。

遵循最新的 [ASF 贡献者协议说明](https://www.apache.org/licenses/contributor-agreements.html)。填写项目通知字段及期望使用的可用 Apache ID，使用认可的方式填写并电子签署 PDF。ASF 已不再接受打印后扫描的表单。

:::warning 签署文件仅发送给 Secretary
使用表单中填写的邮箱，仅向 [secretary@apache.org](mailto:secretary@apache.org) 发送文件。不要抄送项目、提名人或其他收件人，也不要将协议附加到 Issue 或 PR。
:::

涉及雇主知识产权时，应确认是否需要企业贡献者许可协议（CCLA）。CCLA **不能替代**个人 ICLA。

## 3. 激活账号与仓库权限

等待账号操作指引。提名人会与具备权限的 IPMC 成员（通常是导师）协调账号创建及名册更新。

1. 按欢迎邮件配置 [ASF 账号](https://id.apache.org/)。
2. 开启 GitHub 双因素认证，通过 [GitBox](https://gitbox.apache.org/boxer/)关联账号。
3. 接受 GitHub 组织邀请，确认目标项目仓库的访问权限。

最新配置与排障说明见 [Infra 新 Committer 指南](https://infra.apache.org/new-committers-guide.html)。不要分享账号密码或私钥。

## 4. 配置邮件并参与讨论

在 ASF 账号服务中设置转发地址。使用 Apache 邮箱地址发信时，请遵循最新的 [Infra 邮件说明](https://infra.apache.org/committer-email.html)。

订阅[开发邮件列表](mailto:dev-subscribe@seata.apache.org)，并按确认邮件操作。技术讨论应保持公开，Committer 身份本身不赋予订阅 PPMC 私有邮件列表的资格。

## 参与评审

从 [PR 评审指南](../contributor-guide/new-contributor-guide_dev.md#参与-pr-评审)开始，记录评审的提交号、测试及未解决的问题。必要时邀请熟悉相关模块的贡献者协助。

合并前核对当前提交、尚未解决的反馈、必需检查和审批。仓库权限不能替代社区共识。重大设计或尚未解决的社区问题应提交到 `dev@seata.apache.org` 讨论。

</div>
