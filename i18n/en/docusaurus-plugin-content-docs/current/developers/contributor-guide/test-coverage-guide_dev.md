---
title: Test coverage guide
keywords: [Seata, developers]
description: Choose useful test boundaries, run repeatable tests and explain coverage.
toc_max_heading_level: 2
---

# Test coverage guide

<div className="developer-guide">

Choose tests that demonstrate the changed behavior and catch regressions. Coverage helps locate untested code; a high percentage alone does not establish correctness.

## Choose the test boundary

### Unit tests

Test one behavior with small, deterministic fixtures. Cover normal results, invalid input, boundary conditions and failure handling. Use mocks for dependencies outside the test boundary, without asserting incidental implementation details. Follow the module's existing [JUnit](https://junit.org/) and [Mockito](https://site.mockito.org/) conventions.

### Integration tests

Exercise real interactions with databases, registries or other middleware where mocks cannot validate the behavior. Follow the relevant module and [CI configuration](https://github.com/apache/incubator-seata/blob/2.x/.github/workflows/build.yml) for services, versions and opt-in flags. State prerequisites in the PR so another contributor can reproduce the result.

### Compatibility and system tests

For protocol, serialization or transaction changes, identify the supported client/server combinations and test the affected paths, including failures and recovery. State which combinations were tested and which remain unverified.

## Make tests repeatable

- Keep test classes under the relevant module's test source tree and follow its naming conventions.
- Isolate ports, database records and container resources between parallel tests.
- Clean up resources even when assertions fail.
- Prefer bounded condition checks to arbitrary sleeps; fix time and randomness when relevant.
- For a bug fix, show that the regression test fails before the fix and passes afterward.

## Run and report

Use the checked-out revision's build instructions and JDK requirements. The current development instructions are in [BUILDING.md](https://github.com/apache/incubator-seata/blob/2.x/BUILDING.md).

```sh
./mvnw -version
./mvnw clean test
```

The JDK can change which modules are included. Tests requiring external services may need additional configuration. A passing default build is not evidence that every integration or compatibility test ran.

## Interpret coverage

Inspect the [coverage report](https://codecov.io/gh/apache/incubator-seata) for the PR's current commit. Explain uncovered changed branches and add meaningful assertions where needed. The target branch's configuration and required checks determine the enforced threshold; this guide does not impose a separate fixed percentage.

In the PR, record the commit, JDK, command, relevant services, result and any skipped checks. See the [PR review guide](new-contributor-guide_dev.md#help-review-a-pull-request) for presenting verification limits.

</div>
