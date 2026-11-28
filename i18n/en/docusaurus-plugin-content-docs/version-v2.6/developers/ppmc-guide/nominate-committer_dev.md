---
title: Nominate a committer
keywords: [Seata, developers]
description: Discuss, vote, invite and onboard a new Seata committer.
toc_max_heading_level: 2
---

# Nominate a committer

<div className="developer-guide">

This guide is for PPMC members proposing a new committer for Apache Seata™ (incubating). Follow the [Incubator PPMC guide](https://incubator.apache.org/guides/ppmc.html) and the project's agreed personnel process.

:::note Keep personnel deliberations private
Discuss, vote, record the result and invite the candidate privately. Only the welcome announcement belongs on the public dev list. Never copy private deliberations into a public issue or PR.
:::

## 1. Discuss the nomination

Send a proposal to `private@seata.apache.org`. Link sustained contributions and describe constructive collaboration, including documentation, testing, support and reviews. Allow the PPMC to discuss concerns before starting a vote.

The templates below use placeholders such as `${candidate_name}`. Replace every placeholder and use complete thread URLs; do not append a URL to another URL.

<details>
<summary>Discussion email</summary>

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

## 2. Vote and record the outcome

Use the existing Seata personnel process: leave the vote open for **one week**, and require **at least three binding +1 votes and no -1 votes**. Binding votes here are from Seata PPMC members. This local membership process is distinct from [release voting](../release-guide/release-guide_dev.md), where a negative vote is not a veto.

State an explicit closing date and UTC time. Do not close early just because three approvals have arrived. If objections remain or the threshold is not met, continue private discussion rather than sending an invitation.

<details>
<summary>Vote email</summary>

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

After the deadline, post the actual tally and result to the private list. Include positive, neutral and negative votes, distinguishing binding and non-binding votes. Do not copy a success template without checking the count.

<details>
<summary>Result email</summary>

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

## 3. Invite the candidate privately

After a successful vote, email the candidate and copy `private@seata.apache.org`. Allow them to accept or decline. Offer committer responsibilities only. PPMC membership requires its own nomination and decision; repository access does not bypass required review or checks.

<details>
<summary>Invitation email</summary>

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

## 4. Complete access and roster updates

After acceptance and confirmation that an ICLA is on file, ask an authorized IPMC member, normally a mentor, to coordinate account creation or existing-account access and update the [podling roster](https://whimsy.apache.org/roster/ppmc/seata). A PPMC vote alone does not create infrastructure permissions.

Send the [new committer guide](../committer-guide/new-committer_dev.md). Keep signed ICLAs and personal information out of project correspondence; the Secretary handles those documents.

## 5. Welcome the new member

Once acceptance and the required roster/access steps are complete, send a welcome to `dev@seata.apache.org`. Include only public information; omit private discussion and vote links.

<details>
<summary>Public welcome email</summary>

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
