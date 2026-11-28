---
title: Label an issue
keywords: [Seata, developers]
description: Triage Seata issues with evidence-based labels and release milestones.
toc_max_heading_level: 2
---

# Label an issue

<div className="developer-guide">

Labels help contributors find work, identify affected components and understand what remains to be done. Use the repository's [live label catalog](https://github.com/apache/incubator-seata/labels), because names and conventions can change.

## Triage in a consistent order

1. Check for duplicates and read the reproduction or proposal.
2. Identify the affected component and the nature of the work.
3. Add only labels supported by the available evidence.
4. Explain the next action in a comment and update labels as the issue progresses.

For an undisclosed vulnerability, stop public triage and use the [security reporting process](../contributor-guide/reporting-security-issues_dev.md). Do not ask the reporter to post exploit details publicly.

## Choose useful labels

| Purpose | Examples from the repository |
| --- | --- |
| Welcome a small, well-scoped contribution | `good first issue` |
| Identify the affected code | `module/core`, `module/server` |
| Record compatibility work | `compatibility` |
| Communicate urgency | `priority: high`, `priority: normal` |
| Prevent an unready change from merging | `Do Not Merge` |
| Explain a closure | `closed: duplicate`, `closed: solved` |

Use `good first issue` only when the expected behavior, scope and starting point are clear. Explain priority with impact and evidence. A label does not substitute for a review, required check or merge decision.

## Set milestones deliberately

Assign a [milestone](https://github.com/apache/incubator-seata/milestones) when maintainers have agreed on a target release. An issue needing a code change does not automatically have a release commitment. Revisit the milestone when scope changes, and close the issue with a link to the resolving PR or explanation.

</div>
