---
title: New committer guide
keywords: [Seata, developers]
description: Complete ICLA, account and repository setup after a Seata committer invitation.
toc_max_heading_level: 2
---

# New committer guide

<div className="developer-guide">

After accepting a committer invitation from the Apache Seata™ (incubating) PPMC, complete the following steps with your proposer. Committer access does not automatically grant PPMC membership.

## 1. Confirm your acceptance

Reply to the private invitation, keeping the PPMC in the recipient list. You may decline privately and continue contributing as before. Do not forward the personnel discussion to public channels.

## 2. Submit your ICLA

An Individual Contributor License Agreement (ICLA) must be on file before commit rights can be granted. If you already have an ASF account or a recorded ICLA, tell your proposer so the existing record can be used.

Follow the current [ASF contributor agreement instructions](https://www.apache.org/licenses/contributor-agreements.html). Fill in the project notification field and your preferred available Apache ID. Complete and electronically sign the PDF using an accepted method; ASF no longer accepts printing and scanning the form.

:::warning Keep the signed form private
Send the form only to [secretary@apache.org](mailto:secretary@apache.org), from the email address listed in it. Do not copy the project, your proposer or any other recipient. Do not attach the agreement to an issue or PR.
:::

If your employer's intellectual property is involved, review whether a Corporate CLA (CCLA) is needed. A CCLA does **not** replace your individual ICLA.

## 3. Activate your account and repository access

Wait for the account instructions. Your proposer coordinates account creation and roster updates with an authorized IPMC member, normally a mentor.

1. Follow the welcome instructions to configure your [ASF account](https://id.apache.org/).
2. Enable GitHub two-factor authentication and link your accounts through [GitBox](https://gitbox.apache.org/boxer/).
3. Accept the GitHub organization invitation and verify access to the intended project repositories.

Use the [Infra new committer guide](https://infra.apache.org/new-committers-guide.html) for current setup and troubleshooting. Do not share account passwords or private keys.

## 4. Configure email and join discussions

Set your forwarding address in the ASF account service. For sending mail as your Apache address, follow the current [Infra email instructions](https://infra.apache.org/committer-email.html).

Subscribe to [dev@seata.apache.org](mailto:dev-subscribe@seata.apache.org) and follow the confirmation message. Keep technical discussions public. Committer status alone does not entitle you to subscribe to the PPMC private list.

## Participate in reviews

Start with the [PR review guide](../contributor-guide/new-contributor-guide_dev.md#help-review-a-pull-request). Record the reviewed commit, tests and outstanding concerns. Ask contributors familiar with the module for help where needed.

Before merging, verify the current head, unresolved feedback and required checks and approvals. Repository access does not replace community consensus. Discuss substantial designs or unresolved community issues on `dev@seata.apache.org`.

</div>
