---
title: 提名 Committer 指南
keywords: [Seata, developers]
description: 完成 Seata Committer 的讨论、投票、邀请与加入流程。
toc_max_heading_level: 2
---

# 提名 Committer 指南

<div className="developer-guide">

本指南供 Apache Seata™ (incubating) PPMC 成员提名新的 Committer 时使用。请遵循 [Incubator PPMC 指南](https://incubator.apache.org/guides/ppmc.html)及项目约定的人事流程。

:::note 人事讨论保持私密
讨论、投票、结果记录和邀请均通过私有渠道进行，只有欢迎公告发送到公开开发列表。不要将私有人事讨论复制到公开 Issue 或 PR。
:::

## 1. 讨论提名

向 `private@seata.apache.org` 发送提名，关联持续贡献的证据，说明候选人的建设性协作，包括文档、测试、支持和评审工作。发起投票前，让 PPMC 充分讨论疑问。

以下模板使用 `${candidate_name}` 等占位符。发送前替换全部占位符，讨论链接填写完整 URL，不要将两个 URL 拼接。

<details>
<summary>讨论邮件</summary>

```text
To: private@seata.apache.org
Subject: [DISCUSS] Nominate ${candidate_name} as a committer

Hi all,

I propose inviting ${candidate_name} to become a committer
of Apache Seata (incubating).

Public contribution examples: ${contribution_links}
Reasons for the nomination: ${nomination_summary}

Please share your views on this private thread.

Regards,
${proposer_name}
```

</details>

## 2. 投票并记录结果

沿用 Seata 现有的人事流程：投票持续**一周**，需要**至少三个有约束力的 +1 且没有 -1**。此处有约束力的投票来自 Seata PPMC 成员。这是本地成员管理流程，与负票不构成否决的[发布投票](../release-guide/release-guide_dev.md)不同。

明确截止日期及 UTC 时间，不能因为提前收到三个赞成票就结束投票。如果仍有异议或未达到通过条件，应继续私下讨论，不应发送邀请。

<details>
<summary>投票邮件</summary>

```text
To: private@seata.apache.org
Subject: [VOTE] New committer: ${candidate_name}

Hi all,

Following the discussion at ${discussion_url}, please vote on
inviting ${candidate_name} to become a committer.

The vote closes at ${closing_datetime_utc}, one week after opening.
The local process requires at least three binding +1 votes and no -1.
Please identify whether your vote is binding as a Seata PPMC member.

[ ] +1 approve
[ ] +0 no opinion
[ ] -1 disapprove (please explain)

Regards,
${proposer_name}
```

</details>

截止后在私有列表发布实际票数和结果，分别列出赞成、中立与反对票，并区分是否具有约束力。不要未经核对就套用“投票通过”的模板。

<details>
<summary>结果邮件</summary>

```text
To: private@seata.apache.org
Subject: [RESULT] [VOTE] New committer: ${candidate_name}

Hi all,

The vote has closed. Result: ${passed_or_not_passed}.
Binding votes: ${plus_one_count} +1, ${zero_count} +0,
${minus_one_count} -1.
Binding voters and their votes: ${binding_vote_list}
Non-binding votes: ${non_binding_vote_summary}
Vote thread: ${vote_url}

Next action: ${next_action}

Regards,
${proposer_name}
```

</details>

## 3. 私下邀请候选人

投票通过后，向候选人发送邀请并抄送 `private@seata.apache.org`，允许其接受或谢绝。邀请仅涉及 Committer 职责，PPMC 身份需要独立的提名与决定。仓库权限不免除必需的评审与检查。

<details>
<summary>邀请邮件</summary>

```text
To: ${candidate_email}
Cc: private@seata.apache.org
Subject: Invitation to become an Apache Seata (incubating) committer

Hi ${candidate_name},

The Apache Seata PPMC invites you to become a committer.
This invitation grants committer responsibilities, not PPMC membership.
Please continue to follow project review and consensus practices.
You may accept or decline privately and continue contributing either way.
Please reply to all with your decision.

If you accept, please tell us whether you already have an ASF account
or an ICLA on file. If an ICLA is needed, follow:
https://www.apache.org/licenses/contributor-agreements.html
Send the signed form only to secretary@apache.org; do not copy us.

Regards,
${proposer_name}
```

</details>

## 4. 完成权限与名册更新

候选人接受且确认 ICLA 已归档后，请具备权限的 IPMC 成员（通常是导师）协调新账号创建或已有账号授权，并更新[孵化项目名册](https://whimsy.apache.org/roster/ppmc/seata)。PPMC 投票本身不会创建基础设施权限。

请发送[新 Committer 指南](../committer-guide/new-committer_dev.md)。签署的 ICLA 与个人信息不应出现在项目通信中，这些文件由 Secretary 处理。

## 5. 公开欢迎

确认候选人接受邀请并完成所需的名册及权限步骤后，向 `dev@seata.apache.org` 发送欢迎邮件。仅使用公开信息，不附带私有讨论或投票链接。

<details>
<summary>公开欢迎邮件</summary>

```text
To: dev@seata.apache.org
Subject: Welcome new committer: ${candidate_name}

Hi community,

Please welcome ${candidate_name} as a new Apache Seata (incubating)
committer. Thank you for your contributions and collaboration.

Public profile: https://github.com/${candidate_github_id}
${candidate_name}, you are welcome to introduce yourself.

Regards,
${proposer_name}
```

</details>

</div>
