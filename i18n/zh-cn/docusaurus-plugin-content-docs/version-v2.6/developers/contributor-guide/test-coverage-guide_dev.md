---
title: 测试覆盖率指南
keywords: [Seata, developers]
description: 选择有效的测试边界，保证测试可复现并说明覆盖率与验证范围。
toc_max_heading_level: 2
---

# 测试覆盖率指南

<div className="developer-guide">

选择能够验证行为变化并捕获回归的测试。覆盖率有助于发现未测试的代码，但高百分比本身不能证明正确性。

## 选择测试边界

### 单元测试

使用小而确定的数据集验证一个行为，覆盖正常结果、无效输入、边界条件和失败处理。对测试边界之外的依赖使用 Mock，避免断言无关的实现细节。遵循所在模块已有的 [JUnit](https://junit.org/) 与 [Mockito](https://site.mockito.org/) 使用约定。

### 集成测试

当 Mock 无法验证实际行为时，测试与数据库、注册中心等中间件的真实交互。服务、版本和启用参数以所在模块及 [CI 配置](https://github.com/apache/incubator-seata/blob/2.x/.github/workflows/build.yml)为准。在 PR 中注明前置条件，方便其他贡献者复现。

### 兼容性与系统测试

涉及协议、序列化或事务行为的修改，应明确支持的客户端与服务端组合，验证受影响的路径，包括失败和恢复场景。说明已验证的组合及尚未验证的范围。

## 保证测试可重复

- 将测试类放在相应模块的测试源码目录，遵循模块的命名约定。
- 隔离并行测试使用的端口、数据库记录和容器资源。
- 即使断言失败，也要清理资源。
- 优先使用有时间上限的条件检查，避免任意等待；必要时固定时间与随机输入。
- 修复缺陷时，确认回归测试在修复前失败、修复后通过。

## 执行与记录

遵循检出版本的构建说明和 JDK 要求。当前开发分支的说明见 [BUILDING.md](https://github.com/apache/incubator-seata/blob/2.x/BUILDING.md)。

```sh
./mvnw -version
./mvnw clean test
```

JDK 版本会影响参与构建的模块，依赖外部服务的测试可能需要额外配置。默认构建通过，并不代表所有集成测试或兼容性测试都已运行。

## 理解覆盖率

查看 PR 当前提交对应的[覆盖率报告](https://codecov.io/gh/apache/incubator-seata)。解释未覆盖的变更分支，并补充有意义的断言。实际执行的阈值由目标分支配置和必需检查决定，本指南不额外规定固定百分比。

在 PR 中记录提交号、JDK、命令、相关服务、结果及跳过的检查。如何说明验证边界，参见 [PR 评审指南](new-contributor-guide_dev.md#参与-pr-评审)。

</div>
