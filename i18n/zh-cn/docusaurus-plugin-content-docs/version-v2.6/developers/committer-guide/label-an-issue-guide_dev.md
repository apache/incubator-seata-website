---
title: Issue 标签指南
keywords: [Seata, developers]
description: 依据问题证据设置 Seata Issue 标签与发布里程碑。
toc_max_heading_level: 2
---

# Issue 标签指南

<div className="developer-guide">

标签帮助贡献者寻找任务、定位组件并了解后续工作。请以仓库的[实时标签目录](https://github.com/apache/incubator-seata/labels)为准，名称与约定可能调整。

## 按顺序分诊

1. 检查是否重复，阅读复现步骤或提案。
2. 确认受影响组件与工作类型。
3. 只添加有现有证据支持的标签。
4. 在评论中说明下一步，随问题进展更新标签。

涉及未披露漏洞时，停止公开分诊，改用[安全报告流程](../contributor-guide/reporting-security-issues_dev.md)。不要要求报告者公开利用细节。

## 选择有用的标签

| 用途 | 仓库中的示例 |
| --- | --- |
| 欢迎范围明确的小型贡献 | `good first issue` |
| 标识受影响代码 | `module/core`、`module/server` |
| 标识兼容性工作 | `compatibility` |
| 表达紧急程度 | `priority: high`、`priority: normal` |
| 阻止尚未就绪的变更合并 | `Do Not Merge` |
| 解释关闭原因 | `closed: duplicate`、`closed: solved` |

仅在预期行为、任务范围和入手位置清楚时使用 `good first issue`。优先级应有影响与证据支撑。标签不能替代评审、必需检查或合并决策。

## 有依据地设置里程碑

维护者已明确目标版本后，再设置[里程碑](https://github.com/apache/incubator-seata/milestones)。需要修改代码不代表已经承诺某个发布版本。范围变化时重新检查里程碑；关闭问题时，关联解决问题的 PR 或说明原因。

</div>
