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

Check each source archive's `LICENSE`, `NOTICE` and applicable headers against the [ASF release policy](https://www.apache.org/legal/release-policy.html); repository licensing alone does not verify the packaged release. Dated evidence for Seata `2.7.0` and Seata Go `2.2.0`—including third-party header and license remediation and CI checks—is recorded in [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope).

### LC20 · Dependency restrictions

Review mandatory and bundled dependencies against the [ASF third-party licensing guidance](https://www.apache.org/legal/resolved.html). Automated checks (such as SkyWalking-Eyes `dependency` screening, binary-license verification in Seata `2.7.0`, and fixed license-check exit-code propagation in Seata Go `2.2.0`) are noted in [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope), but an inventory or CI run does not replace per-release review of new and transitive dependencies.

### LC30 · Open-source dependencies

For each assessed release, record bundled dependency versions, upstream sources and selected licenses, including transitive dependencies. Recent remediation records (such as `normalize.css-MIT`, bundled font licenses, and replacing `CDDL+GPL-1.1` with `CDDL-1.1` in Seata `2.7.0`, alongside Go BSD and GitHub MIT attribution in Seata Go `2.2.0`) and remaining review limits are listed in [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope).

### LC40 · Contributor agreements

The [ICLA process](committer-guide/new-committer_dev.md#2-submit-your-icla) requires a recorded agreement before commit rights are granted. As of 2026-12-28, the ASF LDAP `seata` group on the [podling roster](https://whimsy.apache.org/roster/ppmc/seata) lists 49 committers; authorized maintainers verify agreements without publishing signed forms or personal data. Unfilled incubation status-page dates (SGA and IP clearance) are noted in [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope).

### LC50 · Ownership and notices

Review `LICENSE`, `NOTICE` and third-party attribution in each archive, retaining appropriate upstream notices rather than replacing third-party headers with ASF headers indiscriminately. Dated `NOTICE` checks (`Copyright 2023-2026 The Apache Software Foundation` on `v2.7.0` and `v2.2.0`) and the Seata Go `2.2.0` RC1–RC3 attribution remediation (with its open `master` backport) are recorded in [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope).

## Releases

### RE10 · Source releases

The [Seata](https://seata.apache.org/download/seata-server/) and [Seata Go](https://seata.apache.org/download/seata-go/) download pages place official source releases first and link archived releases. Ten incubating source releases (`Seata 2.1.0–2.7.0` and `Seata Go 2.0.0–2.2.0`), their archive locations, and remaining distribution-directory cleanup items are listed in [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope).

### RE20 · Release authorization

For a podling, both a community vote on `dev@` and IPMC approval on `general@incubator` are required; the [release guide](release-guide/release-guide_dev.md) explains the separate thresholds. The `dev@` and `general@` result threads for all 10 incubating releases—including the Seata Go `2.2.0` RC1 and RC2 withdrawals before RC3 approval—are linked in [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope).

### RE30 · Integrity and signatures

Archived releases include source tarballs, detached `.asc` signatures and `.sha512` checksums alongside the [signing KEYS](https://downloads.apache.org/incubator/seata/KEYS) file, and both download pages provide `gpg` and `shasum` verification commands. Reviewers should still verify checksums, detached signatures and signing-key fingerprints directly for any assessed artifact rather than inferring them from file names; see [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope).

### RE40 · Convenience binaries

The source archive is the official Apache release; convenience binaries and Go Modules may accompany it without a separate guarantee. Both [Seata](https://seata.apache.org/download/seata-server/) and [Seata Go](https://seata.apache.org/download/seata-go/) download pages separate source releases from convenience binaries or Go Modules, and the [release checklist](release-guide/release-guide_dev.md#3-verify-the-candidate) together with Seata `2.7.0` clean-source rebuild and binary-license CI checks are noted in [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope).

### RE50 · Documented release process

The [release guide](release-guide/release-guide_dev.md) documents candidate preparation, verification, voting and publication, and the 10 incubating releases rotated across 10 distinct release managers. Commands should still be verified against the selected release branch; because `release-guide_dev.md` mainly covers the Java repository, documenting Seata Go release steps remains an open follow-up in [Release and licensing evidence and its scope](#release-and-licensing-evidence-and-its-scope).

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

## Release and licensing evidence and its scope

Evidence checked on 2026-12-28:

### Incubating releases and release-manager rotation

- **Archives and signing keys:** [Seata archive](https://archive.apache.org/dist/incubator/seata/), [Seata Go archive](https://archive.apache.org/dist/incubator/seata/incubator-seata-go/), and [signing KEYS](https://downloads.apache.org/incubator/seata/KEYS).
- **Release matrix:** 10 formal incubating releases across two repositories (7 for Seata `2.1.0–2.7.0` and 3 for Seata Go `2.0.0–2.2.0`), each archived with source packages, `.asc` detached signatures, `.sha512` checksums and a corresponding Git tag, executed by 10 distinct release managers:

| Release | Date (`general@` result / announce) | Release Manager | `dev@` result | `general@` result |
| --- | --- | --- | --- | --- |
| Seata `2.1.0` | 2024-08-31 | Min Ji (`jimin`) | [dev@ result](https://lists.apache.org/thread/ybo9c5hrx2h2glg2bdgs3t22xg734y7r) | [general@ result](https://lists.apache.org/thread/z8jkdjjworfncmvytkpw4h6vngc267o6) |
| Seata `2.2.0` | 2024-10-10 | Jianbin Chen (`jianbin`) | [dev@ result](https://lists.apache.org/thread/pd2l3vrf7bxgl6nnhovt5z2d77f3m0sl) | [general@ result](https://lists.apache.org/thread/pgqrf4qcy9pldvjfjv4dhxwnrdpvqykd) |
| Seata `2.3.0` | 2025-03-18 | Te Wang (`yixia`) | [dev@ result](https://lists.apache.org/thread/yc16ch0s99yfvhb7xvvw6d0gmjdh0r1j) | [general@ result](https://lists.apache.org/thread/gjrsqwymkqnnmb0zs67pvn6zddhlhkxo) |
| Seata `2.4.0` | 2025-06-27 | Zhengtao Zhong (`jsbxyyx`) | [dev@ result](https://lists.apache.org/thread/qj26l6fdw4d30txycz5nyz2dsqohyd0h) | [general@ result](https://lists.apache.org/thread/gqc5wqwbl7obgrxf6fdb1gplwxgf6hw9) |
| Seata `2.5.0` | 2025-08-01 | Jingliu Xiong (`xjlgod`) | [dev@ result](https://lists.apache.org/thread/508srd74ylktff11od75snog7oyry9ds) | [general@ result](https://lists.apache.org/thread/fqyckn09y0rn3ztyk460m7j06ogbbvg9) |
| Seata Go `2.0.0` | 2025-09-24 | Feng Zhang (`zfeng`) | [dev@ result](https://lists.apache.org/thread/zg3l67p09nrrllcy4t3oq77zwohrwklw) | [general@ result](https://lists.apache.org/thread/pl0p8w41xv3pll9451clqmdj8jyrry8g) |
| Seata `2.6.0` | 2026-02-10 | Jiawei Zhang (`zhangjiawei`) | [dev@ result](https://lists.apache.org/thread/h6vmv8n4rnzfgwyndfjx3kc5sg0zdld7) | [general@ result](https://lists.apache.org/thread/28n9jxdph0x8wkj4vh7xmw7kxgopozl7) |
| Seata Go `2.1.0` | 2026-03-10 | Xiaofeng Lv (`lxfeng`) | [dev@ result](https://lists.apache.org/thread/s3hno7svrfobcoz5zzpowjbqr4kkcl8m) | [general@ result](https://lists.apache.org/thread/xs3kjyxm5l53nl66r56o4p5dz5p15hpx) |
| Seata `2.7.0` | 2026-12-13 ([announce 2026-12-17](https://lists.apache.org/thread/91kofs60t3tnts80ofjvk8w10xfp71yx)) | Minghua Xie (`minghua`) | [dev@ result](https://lists.apache.org/thread/mb2jxh6pwh6rmok7gf4v4cwwzoqdk9z6) | [general@ result](https://lists.apache.org/thread/65nkrxbb613dq4noyw1wktrq1t1c1s9w) |
| Seata Go `2.2.0` | 2026-12-26 ([announce](https://lists.apache.org/thread/5fjccq5bvkprqyjw190mw43ng5dp6j5c)) | Tun Guo / FinnTew (`tew`) | [dev@ result](https://lists.apache.org/thread/nsg8z6nmyqxmtqf3nf0qt2g99rp9z0rt) | [general@ result](https://lists.apache.org/thread/f2gpdrtqp3rfx6cy3k8jhywvd3wqvsot) |

### Seata Go `2.2.0` RC1–RC3 attribution remediation and CI checks

- **RC1:** [incubator-seata-go#1210](https://github.com/apache/incubator-seata-go/pull/1210) added the full Go BSD license text; the RC1 [dev@ vote thread](https://lists.apache.org/thread/b8vql7t2dm7g739cz1k7pfjt2wm2mcbd) was withdrawn on 2026-12-05 ([cancellation thread](https://lists.apache.org/thread/s85wzn705rztpwq860pm7y6v30fp7j19)). Follow-up PRs merged before RC2:
  - [incubator-seata-go#1240](https://github.com/apache/incubator-seata-go/pull/1240) updated the `NOTICE` copyright year to 2026.
  - [incubator-seata-go#1241](https://github.com/apache/incubator-seata-go/pull/1241) restored Go Authors BSD headers on `pkg/datasource/sql/util/{convert,ctxutil,sql}.go`, corrected `lockkey.go` attribution, removed the broad `.github` license-check exclusion, added the `.licenserc-go-bsd.yaml` CI check, and fixed dependency-check exit-code propagation.
  - [incubator-seata-go#1244](https://github.com/apache/incubator-seata-go/pull/1244) retained the GitHub MIT license attribution for `codeql.yml`.
- **RC2:** RC2 cleared [dev@](https://lists.apache.org/thread/rks54z6k037kbgc52n2rz3wpdhk674yw) and went to [general@](https://lists.apache.org/thread/l86g39wchqo7zh1jgto8qygtxllgf3t0). On 2026-12-10, IPMC review flagged attribution in `pkg/util/convert/convert.go` ([review note](https://lists.apache.org/thread/16wwwrdzoq6nso51mzx5brspxtkvnhko)) and noted that `KEYS` links should point to `downloads.apache.org` ([KEYS note](https://lists.apache.org/thread/993ylw2m5vkqpwzo5376xcd0ft2wnyh4)); the release manager withdrew RC2 the same day ([cancellation thread](https://lists.apache.org/thread/rsjw46lfdgmjtw2y3w5kcqb2y3h4gdp6)).
- **RC3:** On 2026-12-11, [incubator-seata-go#1259](https://github.com/apache/incubator-seata-go/pull/1259) on the `2.2.0-release` branch restored the Go Authors BSD header on `pkg/util/convert/convert.go`, updated `LICENSE`, and added the file to `.licenserc-go-bsd.yaml`. RC3 underwent independent verification on `dev@` (3 binding + 3 non-binding votes, [dev@ result](https://lists.apache.org/thread/nsg8z6nmyqxmtqf3nf0qt2g99rp9z0rt)), received 3 binding IPMC `+1` votes on `general@` ([general@ result](https://lists.apache.org/thread/f2gpdrtqp3rfx6cy3k8jhywvd3wqvsot)), and was announced on 2026-12-26 ([announcement](https://lists.apache.org/thread/5fjccq5bvkprqyjw190mw43ng5dp6j5c)).

### Seata `2.7.0` release and compliance checks

- [incubator-seata#8336](https://github.com/apache/incubator-seata/pull/8336) cleaned up `.licenserc.yaml` exclusion comments and switched the `README.md` `LICENSE` link to a relative path.
- [incubator-seata#8338](https://github.com/apache/incubator-seata/pull/8338) completed bundled font license files and fixed release assembly compliance.
- [incubator-seata#8378](https://github.com/apache/incubator-seata/pull/8378) merged `2.7.0` compliance fixes into `2.x`, including `normalize.css-MIT`, ANTLR MySQL grammar `META-INF/LICENSE`, `PathMap.js` Snap.svg attribution, and replacing `CDDL+GPL-1.1` with `CDDL-1.1`.
- [incubator-seata#8374](https://github.com/apache/incubator-seata/pull/8374) and [incubator-seata#8395](https://github.com/apache/incubator-seata/pull/8395) added `.github/workflows/source-archive-build.yml` and `script/release/verify_binary_licenses.py` to rebuild offline from a clean source archive and verify binary distribution legal files in CI, alongside `.github/workflows/license-checker.yaml` (SkyWalking-Eyes `header` and `dependency` checks).

### Download pages, ICLA roster and copyright notices

- **Download pages:** [seata.apache.org/download/seata-server/](https://seata.apache.org/download/seata-server/) (updated to `2.7.0` in [incubator-seata-website#1152](https://github.com/apache/incubator-seata-website/pull/1152)) and [seata.apache.org/download/seata-go/](https://seata.apache.org/download/seata-go/) (updated to `2.2.0` in [incubator-seata-website#1153](https://github.com/apache/incubator-seata-website/pull/1153)) place official source releases first, separate convenience binaries and Go Modules, and provide `closer.lua`, `.asc`/`.sha512`, `KEYS` links and `gpg`/`shasum` verification commands.
- **ICLA and committer roster:** As of 2026-12-28, the ASF LDAP `seata` group lists 49 committers on the [podling roster](https://whimsy.apache.org/roster/ppmc/seata); signed forms and personal data are not published.
- **Copyright notices:** `NOTICE` in both `v2.7.0` and `v2.2.0` states `Copyright 2023-2026 The Apache Software Foundation` and retains upstream attribution notices.

### Scope and open follow-ups

- **Seata Go `master` backport and historical archives:** [incubator-seata-go#1284](https://github.com/apache/incubator-seata-go/pull/1284) (backporting `#1259` to `master`) remains open as of 2026-12-28. Archived `2.0.0` and `2.1.0` releases still contain pre-remediation files; `v2.2.0` incorporates the fix.
- **Distribution and archive directories:** As of 2026-12-28, `downloads.apache.org/incubator/seata/` still keeps older `2.6.0/` and `incubator-seata-go/v2.1.0/` directories (`v2.1.0` used the pre-normalization name `incubator-seata-go-v2.1.0-src.tar.gz`, normalized in `v2.2.0`), and `archive.apache.org/dist/incubator/seata/incubator-seata-go/2.0.0/` retains a historical `2.0.0-RC1/` subdirectory. If those older release lines are no longer actively maintained, cleaning `downloads` so older artifacts remain only in `archive` is a pending follow-up.
- **Incubation status page:** As of 2026-12-28, the News section on the [incubation status page](https://incubator.apache.org/projects/seata.html) stops at `2025-08-17` (missing 5 subsequent releases and recent new members), and the Copyright, Verify distribution rights and Committers rows remain blank (`-`); SGA and IP clearance completion dates need to be recorded by the PPMC and mentors.
- **Review and documentation boundaries:** CI dependency license checks and release checklists do not replace per-release human review of new and transitive dependencies. In addition, `release-guide_dev.md` mainly covers the Java repository, and Seata Go release instructions remain to be documented or cross-linked.

## Branding evidence and its scope

Evidence checked on 2026-11-29:

- **Name search:** [PODLINGNAMESEARCH-242](https://issues.apache.org/jira/browse/PODLINGNAMESEARCH-242) is resolved with resolution Fixed. This is a name-suitability record, not a trademark assignment instrument.
- **SEATA mark transfer:** the [Brand Management report in the 2026-10-21 Board minutes](https://www.apache.org/foundation/board/minutes/2026/board_minutes_2026_10_21.html#attachment-1) records the transfer as completed. This updates the earlier unfinished-transfer status in the [2026-08-19 Seata report](https://www.apache.org/foundation/board/minutes/2026/board_minutes_2026_08_19.html). The [published text of the October minutes](https://www.apache.org/foundation/records/minutes/2026/board_minutes_2026_10_21.txt) is also available.
- **Scope still to document:** the Board statement does not enumerate registration numbers, jurisdictions, logo copyright or other branding assets. If the assessment covers those assets, link the corresponding ASF confirmation rather than extending the SEATA mark statement to all of them.
- **Other domains:** record the domain, its purpose and an ASF ownership/transfer confirmation. An HTTP redirect to the Apache website is not ownership evidence.

Keep this evidence separate from trademark usage policy and from the software LICENSE/NOTICE files.
When records change, update the dated references and coordinate with the PPMC, mentors and ASF Brand Management.
Publish only information approved for public disclosure, not signed agreements or confidential correspondence.
For suspected misuse, retain the URL, observation date and context and follow the [ASF reporting process](https://www.apache.org/foundation/marks/reporting.html).

</div>
