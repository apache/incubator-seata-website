---
title: 为 Seata 贡献
keywords: [Seata, developers]
description: 准备、验证并提交范围明确的 Apache Seata 贡献。
toc_max_heading_level: 2
---

# 为 Seata 贡献

<div className="developer-guide">

本指南帮助你为 Apache Seata™ (incubating) 准备范围明确、可复现的贡献。首次参与请先阅读[新贡献者向导](contributor-guide/new-contributor-guide_dev.md)。

## 报告安全问题

尚未披露的漏洞请使用[私有安全报告流程](contributor-guide/reporting-security-issues_dev.md)。在协调披露之前，不要将漏洞细节放入公开 Issue 或 PR。

## 报告一般问题

先搜索已有 [Issue](https://github.com/apache/incubator-seata/issues)，再使用 [Issue 选择页](https://github.com/apache/incubator-seata/issues/new/choose)提交。包含版本、环境、预期与实际行为，以及最小复现。删除密码、令牌、个人信息和私有业务数据。

使用问题请到 [Q&A 讨论区](https://github.com/apache/incubator-seata/discussions/categories/q-a)。重大设计变更应在 [dev@seata.apache.org](mailto:dev@seata.apache.org) 讨论，并在 Issue 中关联公开讨论链接。

## 代码和文档贡献

### 工作区准备

Fork 目标仓库并克隆自己的 fork。以下示例适用于 Java 仓库，执行前请替换 `YOUR_GITHUB_ID`。

```sh
git clone https://github.com/YOUR_GITHUB_ID/incubator-seata.git
cd incubator-seata
git remote add upstream https://github.com/apache/incubator-seata.git
git fetch upstream
git switch -c your_awesome_patch upstream/2.x
```

### 分支定义

Java 仓库当前使用 `2.x` 开发分支，网站仓库使用 `docusaurus`。选择基线前请查看目标仓库的贡献说明。回移修复应与维护者协调，并针对每个目标分支分别提交 PR。

### 构建与验证

当前开发分支请遵循 [BUILDING.md](https://github.com/apache/incubator-seata/blob/2.x/BUILDING.md)；修改历史版本时，请使用对应标签中的说明。在仓库根目录运行：

```sh
./mvnw -version
./mvnw clean test
```

JDK 的选择会影响参与构建的模块。完整发行包有单独的 JDK 和打包要求，请按构建指南执行。带有 `-DskipTests` 的打包命令不会执行测试。

网站修改请遵循[网站指南](committer-guide/website-guide_dev.md)，完成两种语言的构建与浏览器检查。

### 提交规则

每次提交围绕一个完整的改动，标题简要说明行为变化，正文补充动机或重要取舍。遵循目标仓库的贡献与格式约定，避免无关格式化和生成文件。

### PR 描述

向正确的上游分支提交 PR，并填写[模板](https://github.com/apache/incubator-seata/blob/2.x/.github/PULL_REQUEST_TEMPLATE.md)，包括：

- 问题说明及关联的 Issue 或设计讨论。
- 修改后的行为、兼容性影响与升级注意事项。
- 验证命令、结果及未验证的范围。
- 按仓库要求补充的发布说明或变更记录。

将后续修改推送到同一分支。通过代码、验证证据或清楚的解释回应评审意见，并重新核对当前提交的 CI 结果。

## 测试用例贡献

修复缺陷时添加回归测试，修改行为时覆盖相关边界及失败场景。[测试覆盖率指南](contributor-guide/test-coverage-guide_dev.md)介绍测试边界、隔离与结果记录。优先编写能捕获缺陷的测试，避免只重复实现逻辑。

## 其他参与方式 {#致力于帮助任何事情}

复现问题、改善翻译、回答使用问题或[参与 PR 评审](contributor-guide/new-contributor-guide_dev.md#参与-pr-评审)，都不需要提交权限。

## 代码风格

遵循所在模块和目标分支的代码约定与格式化配置。推送前检查 diff：保留许可声明，说明公开行为，移除调试输出和无关改动。引入第三方代码或媒体需要兼容的许可与适当归属说明；来源不明确时应先讨论。

</div>
