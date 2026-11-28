---
title: Reporting security issues
keywords: [Seata, developers]
description: Report undisclosed Seata vulnerabilities privately and coordinate disclosure.
toc_max_heading_level: 2
---

# Reporting security issues

<div className="developer-guide">

Report suspected, undisclosed vulnerabilities privately so that the project can investigate and coordinate a fix.

:::warning Use a private channel
Email [private@seata.apache.org](mailto:private@seata.apache.org). Do not publish an undisclosed vulnerability in an issue, PR, mailing-list discussion or public proof of concept.
:::

## Prepare your report

Send a plain-text description, with one vulnerability per email:

- Affected Seata version, component and relevant configuration.
- Expected behavior and the observed security impact.
- Minimal reproduction steps or a proof of concept that the team can run safely.
- Any known prerequisites, workarounds or proposed fix.

Remove credentials, personal information and production data. Do not attach screenshots or documents when the information can be provided as text. Keep follow-up messages in the same private thread.

## Coordinate investigation and disclosure

The project assesses the report and works privately with the reporter on validation and remediation. Where a fix is needed, the project coordinates a release and public advisory through the [ASF vulnerability handling process](https://www.apache.org/security/#vulnerability-handling). Disclosure timing depends on the investigation; this page does not promise a response or release deadline.

If you cannot reach the project, contact [security@apache.org](mailto:security@apache.org) as described in the [ASF reporting instructions](https://www.apache.org/security/#reporting-a-vulnerability). The repository's [security policy](https://github.com/apache/incubator-seata/security/policy) is the entry point for current reporting guidance.

## Find public information or ask for help

For already published vulnerabilities, consult [Seata security advisories](https://github.com/apache/incubator-seata/security/advisories). For ordinary defects and usage questions, use the [issue chooser](https://github.com/apache/incubator-seata/issues/new/choose) or [Q&A discussions](https://github.com/apache/incubator-seata/discussions/categories/q-a), after removing sensitive information.

</div>
