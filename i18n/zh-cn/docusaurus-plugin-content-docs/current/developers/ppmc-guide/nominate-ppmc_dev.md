---
title: 提名 PPMC 成员指南
keywords: [Seata, developers]
description: 完成 Seata PPMC 成员的讨论、投票、邀请与加入流程。
toc_max_heading_level: 2
---

# 提名 PPMC 成员指南

<div className="developer-guide">

本指南供 Apache Seata™ (incubating) PPMC 成员提名新的 PPMC 成员 时使用。请遵循 [Incubator PPMC 指南](https://incubator.apache.org/guides/ppmc.html)及项目约定的人事流程。

:::note 人事讨论保持私密
讨论、投票、结果记录和邀请均通过私有渠道进行，只有欢迎公告发送到公开开发列表。不要将私有人事讨论复制到公开 Issue 或 PR。
:::

## 1. 讨论提名

向 `private@seata.apache.org` 发送提名，关联持续贡献的证据，说明候选人的建设性协作、判断力与共同承担社区治理的准备情况。发起投票前，让 PPMC 充分讨论疑问。

以下模板使用 `${candidate_name}` 等占位符。发送前替换全部占位符，讨论链接填写完整 URL，不要将两个 URL 拼接。

<details>
<summary>讨论邮件</summary>

```text
To: private@seata.apache.org
Subject: [DISCUSS] Nominate ${candidate_name} as a PPMC member

Hi all,

I propose inviting ${candidate_name} to become a PPMC member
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
Subject: [VOTE] New PPMC member: ${candidate_name}

Hi all,

Following the discussion at ${discussion_url}, please vote on
inviting ${candidate_name} to become a PPMC member.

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
Subject: [RESULT] [VOTE] New PPMC member: ${candidate_name}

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

投票通过后，向候选人发送邀请并抄送 `private@seata.apache.org`，允许其接受或谢绝。说明孵化期间 PPMC 的职责；该邀请不赋予 IPMC 或 ASF 会员身份。

<details>
<summary>邀请邮件</summary>

```text
To: ${candidate_email}
Cc: private@seata.apache.org
Subject: Invitation to become an Apache Seata (incubating) PPMC member

Hi ${candidate_name},

The Apache Seata PPMC invites you to become a PPMC member.
This role includes community oversight and confidential PPMC work.
It does not confer IPMC or ASF membership.
You may accept or decline privately and continue contributing either way.
Please reply to all with your decision.

If you accept, we will coordinate the roster update and private-list
subscription with you.

Regards,
${proposer_name}
```

</details>

## 4. 完成权限与名册更新

候选人接受后，与有权限的导师或 IPMC 成员协调更新[孵化项目名册](https://whimsy.apache.org/roster/ppmc/seata)，通过列表管理员安排私有列表订阅，并确认新成员能够收到邮件。已有 Committer 加入 PPMC，不等于重新申请提交权限。

请发送[新 PPMC 成员指南](new-ppmc_dev.md)。

## 5. 公开欢迎

确认候选人接受邀请并完成所需的名册及权限步骤后，向 `dev@seata.apache.org` 发送欢迎邮件。仅使用公开信息，不附带私有讨论或投票链接。

<details>
<summary>公开欢迎邮件</summary>

```text
To: dev@seata.apache.org
Subject: Welcome new PPMC member: ${candidate_name}

Hi community,

Please welcome ${candidate_name} as a new Apache Seata (incubating)
PPMC member. Thank you for your contributions and collaboration.

Public profile: https://github.com/${candidate_github_id}
${candidate_name}, you are welcome to introduce yourself.

Regards,
${proposer_name}
```

</details>

</div>
