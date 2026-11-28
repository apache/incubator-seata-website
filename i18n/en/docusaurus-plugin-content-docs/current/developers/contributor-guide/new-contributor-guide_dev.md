---
title: New contributor guide
keywords: [Seata, developers]
description: Start contributing to Apache Seata through issues, patches and reviews.
toc_max_heading_level: 2
---

# New contributor guide

<div className="developer-guide">

:::tip Choose a starting point
For your first change, follow the steps below. For build and PR details, use [Contributing to Seata](../guide_dev.md); for documentation changes, use the [website guide](../committer-guide/website-guide_dev.md).
:::

Anyone can contribute to Apache Seata™ (incubating). Code, documentation, translations,
reproductions, tests, user support and constructive reviews all help the community.

## Join the discussion

Subscribe by emailing [dev-subscribe@seata.apache.org](mailto:dev-subscribe@seata.apache.org)
and following the confirmation instructions. Read the
[public dev mailing-list archive](https://lists.apache.org/list.html?dev@seata.apache.org).
To unsubscribe, email [dev-unsubscribe@seata.apache.org](mailto:dev-unsubscribe@seata.apache.org).

## Report a problem or propose a change

Search existing [issues](https://github.com/apache/incubator-seata/issues) and
[pull requests](https://github.com/apache/incubator-seata/pulls) first. Use the
[issue chooser](https://github.com/apache/incubator-seata/issues/new/choose) for bug reports
or feature requests, and [Q&A discussions](https://github.com/apache/incubator-seata/discussions/categories/q-a)
for usage questions. Include the version, environment, observed and expected behavior,
and reproduction steps when reporting a bug. Remove credentials and private data.

Report suspected vulnerabilities privately using the
[security policy](https://github.com/apache/incubator-seata/security/policy), not a public issue.
Discuss substantial design changes on `dev@seata.apache.org` and link the discussion in the issue or PR.

## Send a pull request

The current Java development branch is `2.x`. Check the target repository's default branch
and contribution instructions before starting; other Seata repositories have different branches.
In a clean clone of your fork, add the upstream remote once, then create a topic branch:

```sh
git remote add upstream https://github.com/apache/incubator-seata.git
git fetch upstream
git switch -c your_awesome_patch upstream/2.x
# Make and commit your changes.
git push -u origin your_awesome_patch
```

Open the PR against `apache/incubator-seata:2.x`. Follow the current
[contributing guide](https://github.com/apache/incubator-seata/blob/2.x/CONTRIBUTING.md),
[build instructions](https://github.com/apache/incubator-seata/blob/2.x/BUILDING.md) and
[PR checklist](https://github.com/apache/incubator-seata/blob/2.x/.github/PULL_REQUEST_TEMPLATE.md).
Link the issue, explain the behavior changed and provide the commands/results used to validate it.
Keep the change focused and record it in the required English and Chinese changelogs.

## Help review a pull request

Commit access is not required to read a patch, reproduce a bug, run tests or leave useful review feedback.
Choose an [open PR](https://github.com/apache/incubator-seata/pulls) in an area you know:

1. Read its issue and design discussion, then identify the affected behavior and compatibility risks.
2. Check the current head commit. Record that commit, your environment, commands and results when testing.
3. Leave concrete feedback on the PR, distinguishing a blocking correctness concern from a suggestion or question.
4. State what you reviewed and what remains untested. Revisit relevant feedback when the author updates the patch.

A useful review can be narrow: validating documentation instructions or adding a reproduction is valuable.
A review does not grant merge permission or replace the repository's required approvals and checks.
If you cannot finish, leave a short handoff describing what is done and where another reviewer can help.
For a PR awaiting attention, ask on `dev@seata.apache.org` with its link and a concise summary of the remaining review.

## Grow your responsibilities

Sustained helpful contributions build community trust, including work beyond code.
The [committer nomination guide](../ppmc-guide/nominate-committer_dev.md) and
[PPMC nomination guide](../ppmc-guide/nominate-ppmc_dev.md) describe the nomination process.
There is no automatic promotion based on a PR count. Personnel deliberations belong on the private list;
public contributions and constructive collaboration give the community evidence to consider.

</div>
