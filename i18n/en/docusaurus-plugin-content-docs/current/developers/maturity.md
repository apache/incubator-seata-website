---
title: Maturity assessment
keywords: [Seata, developers]
description: Review evidence and open questions for the 38 Apache project maturity criteria.
toc_max_heading_level: 2
---

# Maturity assessment

<div className="developer-guide">

This is a working evidence map for Apache Seata™ (incubating), based on the [Apache Project Maturity Model](https://community.apache.org/apache-way/apache-project-maturity-model.html). It is a community self-assessment, not a graduation decision or certification.

:::note How to read this assessment
Each item identifies evidence to inspect and limits to check. A process document is not proof that every release or decision followed it. Add dated records and unresolved actions when conducting an assessment; do not treat the entries below as blanket “passed” results.
:::

The criterion labels below summarize the model; consult the official model for the full requirements. Discuss updates on [dev@seata.apache.org](mailto:dev@seata.apache.org), using only information suitable for public disclosure.

## Code

### CD10 · Open-source distribution

The [main repository](https://github.com/apache/incubator-seata) publishes its license and source. Review each distributed component rather than assuming every related repository has identical contents.

### CD20 · Discoverable source

The [contribution guide](guide_dev.md) links the Java repository; the [website guide](committer-guide/website-guide_dev.md) identifies the documentation source.

### CD30 · Reproducible builds

[Build instructions](https://github.com/apache/incubator-seata/blob/2.x/BUILDING.md) describe prerequisites. Record clean-build results, the exact revision and tool versions for the release being assessed.

### CD40 · Release history

Use [Git tags and history](https://github.com/apache/incubator-seata/tags) to identify releases. Verify that each assessed source archive corresponds to its recorded commit.

### CD50 · Contribution provenance

Review commit and PR history together with the [committer onboarding process](committer-guide/new-committer_dev.md). Repository hosting alone does not prove the provenance of every imported file.

## Licenses and copyright

### LC10 · Release license

Check the actual source archive's LICENSE and applicable headers against the [ASF release policy](https://www.apache.org/legal/release-policy.html). A repository license alone does not verify the packaged release.

### LC20 · Dependency restrictions

Review mandatory and bundled dependencies against the [ASF third-party licensing guidance](https://www.apache.org/legal/resolved.html). An inventory is the starting point, not a compatibility determination.

### LC30 · Open-source dependencies

For each assessed dependency, record its version, upstream source and selected license. Verify bundled transitive dependencies too.

### LC40 · Contributor agreements

The [ICLA process](committer-guide/new-committer_dev.md#2-submit-your-icla) requires an agreement before commit rights. Authorized maintainers should verify records without publishing signed forms or personal data.

### LC50 · Ownership and notices

Review LICENSE, NOTICE and third-party attribution in each archive. Retain appropriate upstream notices; do not replace third-party headers with ASF headers indiscriminately.

## Releases

### RE10 · Source releases

The [download page](https://seata.apache.org/download/seata-server/) links release artifacts. Inspect the source archive format and contents for the version under review.

### RE20 · Release authorization

For a podling, both the community vote and IPMC approval are required. Link the actual vote and result threads for each release; the [release guide](release-guide/release-guide_dev.md) explains the separate thresholds.

### RE30 · Integrity and signatures

Verify SHA-512 checksums and detached signatures on the downloaded artifacts, and independently check the signing-key fingerprint. Record the results rather than inferring them from file names.

### RE40 · Convenience binaries

The source archive is the Apache release; convenience binaries may accompany it without a separate guarantee. Use the [release checklist](release-guide/release-guide_dev.md#3-verify-the-candidate) to verify binary provenance and bundled licensing, and clearly distinguish the downloads.

### RE50 · Documented release process

The [release guide](release-guide/release-guide_dev.md) documents candidate preparation, verification, votes and publication. Review its commands against the selected release branch.

## Quality

### QU10 · Honest quality information

Describe module maturity, known limitations and validation scope openly. The [test guide](contributor-guide/test-coverage-guide_dev.md) helps record reproducible evidence; check actual CI requirements rather than inferring overall quality from coverage alone.

### QU20 · Security handling

The [security reporting guide](contributor-guide/reporting-security-issues_dev.md) defines private reporting. Evaluate public advisories and remediation records without exposing confidential reports.

### QU30 · Private security channel

The [security reporting guide](contributor-guide/reporting-security-issues_dev.md) identifies a private contact and the response/disclosure process. Check that the contact is discoverable and maintained, keeping confidential reports private.

### QU40 · Compatibility management

Review upgrade notes and tests for the specific client/server versions and modes involved. Do not claim protocol, data or API compatibility across all releases without supporting evidence.

### QU50 · Responsiveness

Assess a dated sample of [issues and PRs](https://github.com/apache/incubator-seata/issues), including unresolved work. Activity totals alone do not show response quality or timeliness.

## Community

### CO10 · Public information

The [project homepage](https://seata.apache.org/) links documentation and community resources. Check the paths needed by a new participant.

### CO20 · Open participation

The [new contributor guide](contributor-guide/new-contributor-guide_dev.md) welcomes participation. Review actual onboarding and interactions as well as the written guide.

### CO30 · Varied contributions

Documentation, translations, tests, support and constructive reviews are recognized in the contribution guides. Include examples beyond code when evaluating community health.

### CO40 · Recognition of merit

Use dated public appointment announcements and the [roster](https://whimsy.apache.org/roster/ppmc/seata) to evaluate growth. Avoid undated member counts or promotion targets.

### CO50 · Path to responsibility

The [committer](ppmc-guide/nominate-committer_dev.md) and [PPMC](ppmc-guide/nominate-ppmc_dev.md) nomination guides describe distinct roles. Personnel deliberations remain private.

### CO60 · Consensus

Apply the [ASF voting guidance](https://www.apache.org/foundation/voting.html) to the decision type. Consensus can be reached through discussion; not every decision requires a formal vote.

### CO70 · User support

Review the public dev list and [Q&A discussions](https://github.com/apache/incubator-seata/discussions/categories/q-a) for dated examples of helpful responses and unresolved questions.

## Consensus

### CS10 · Identifiable decision makers

The [team page](team/team.md) links the podling roster and explains committers, PPMC members and IPMC oversight.

### CS20 · Documented decisions

Keep technical decisions on public channels, with confidential personnel and security matters handled privately. Review decision records; a single voting threshold does not cover every decision.

### CS30 · Voting rules

The [ASF voting rules](https://www.apache.org/foundation/voting.html), [release guide](release-guide/release-guide_dev.md) and personnel guides identify different decision processes.

### CS40 · Proper use of vetoes

Code vetoes require technical justification under ASF rules. Release votes are not veto-based. Evaluate the actual decision record instead of asserting that vetoes have never occurred.

### CS50 · Asynchronous participation

Summarize material decisions from meetings or chats on the public dev list so people in other time zones can participate. Respect personnel and security confidentiality.

## Independence

### IN10 · Organizational independence

Assess the diversity of active decision makers and concrete decisions using dated, shareable evidence. Unverified employer percentages do not establish independence.

### IN20 · Individual participation

Contributors act as individuals in the community. Review public decision-making behavior; affiliation alone neither proves nor disproves independent judgment.

## Trademark and branding

### TB10 · Consistent branding

Review project-controlled pages and announcements against the [ASF branding policy](https://www.apache.org/foundation/marks/pmcs.html) and [Incubator branding guide](https://incubator.apache.org/guides/branding.html).

### TB20 · Project domains

The primary site is [seata.apache.org](https://seata.apache.org/). Other domains require their own ASF ownership or transfer records; a redirect is not ownership evidence.

### TB30 · Trademark rights

Keep name-search and trademark-transfer evidence distinct. The dated notes below record the SEATA mark transfer without extending it to unlisted assets or jurisdictions.

### TB40 · Brand monitoring

Follow the [ASF trademark reporting process](https://www.apache.org/foundation/marks/reporting.html) and retain dated, shareable observations and follow-up. A policy link alone does not show monitoring activity.

## Branding evidence and its scope

Evidence checked on 2026-11-29:

- **Name search:** [PODLINGNAMESEARCH-242](https://issues.apache.org/jira/browse/PODLINGNAMESEARCH-242) is resolved with resolution Fixed. This is a name-suitability record, not a trademark assignment instrument.
- **SEATA mark transfer:** the [Brand Management report in the 2026-10-21 Board minutes](https://www.apache.org/foundation/board/minutes/2026/board_minutes_2026_10_21.html#attachment-1) records the transfer as completed. This updates the earlier unfinished-transfer status in the [2026-08-19 Seata report](https://www.apache.org/foundation/board/minutes/2026/board_minutes_2026_08_19.html). The [published text of the October minutes](https://www.apache.org/foundation/records/minutes/2026/board_minutes_2026_10_21.txt) is also available. The later [November 2026 podling report](https://cwiki.apache.org/confluence/spaces/INCUBATOR/pages/462816298/November2026) still lists transfer of the existing trademarks as unfinished. Before citing completion in a graduation proposal, the PPMC and mentors should reconcile the scope of the two records with ASF Brand Management and link the public clarification here.
- **Scope still to document:** the Board statement does not enumerate registration numbers, jurisdictions, logo copyright or other branding assets. If the assessment covers those assets, link the corresponding ASF confirmation rather than extending the SEATA mark statement to all of them.
- **Other domains:** record the domain, its purpose and an ASF ownership/transfer confirmation. An HTTP redirect to the Apache website is not ownership evidence.

Keep this evidence separate from trademark usage policy and from the software LICENSE/NOTICE files.
When records change, update the dated references and coordinate with the PPMC, mentors and ASF Brand Management.
Publish only information approved for public disclosure, not signed agreements or confidential correspondence.
For suspected misuse, retain the URL, observation date and context and follow the [ASF reporting process](https://www.apache.org/foundation/marks/reporting.html).

</div>
