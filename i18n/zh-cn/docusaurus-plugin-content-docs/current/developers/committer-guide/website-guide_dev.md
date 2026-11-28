---
title: 网站指南
keywords: [Seata, developers]
description: 定位、编辑、构建并预览 Seata 网站的本地化文档。
toc_max_heading_level: 2
---

# 网站指南

<div className="developer-guide">

网站源代码位于 [apache/incubator-seata-website](https://github.com/apache/incubator-seata-website)，使用 `docusaurus` 分支。任何人都可以通过 PR 提交文档改进。

## 找到源文件

修改 `i18n/en/` 与 `i18n/zh-cn/` 下的本地化内容。开发者文档位于各语言的 `docusaurus-plugin-content-docs/` 目录：

- `current/developers/` 对应 **Next** 版本。
- `version-v2.6/developers/` 对应当前通过 `/docs/` 展示的 **v2.6** 版本。

默认版本以 `docusaurus.config.js` 为准。`docs/` 或 `versioned_docs/` 中标记为 `Placeholder. DO NOT DELETE.` 的文件用于保留文档 ID，请修改其本地化副本，不要修改生成的 `build/` 文件。

通用社区指南应同步更新当前版和默认版本的翻译。旧版本文档仅在修正明确适用时调整。侧边栏修改涉及 `sidebars.js` 和对应的版本化侧边栏文件。

## 组织页面内容

开头说明用途与预期结果。每页使用一个标题，采用明确的小节标题、简短段落和步骤列表。文档之间使用相对 Markdown 链接，保留语言与版本上下文。

必要要求应直接可见，较长的可选邮件示例放入标题清楚的折叠区域。代码块标明语言，解释占位符，并在发布前核对命令。图片需要替代文本，并按许可要求注明来源。

按读者的任务选择结构：

- **操作指南：**概述、前置条件、分步操作、结果验证与后续步骤。
- **概念说明：**背景、机制、图示与限制。
- **参考文档：**用途、分组参数或 API、示例与相关指南。

不同平台的互斥操作使用标签页展示。必要警告不要折叠，可选输出或长示例可以展开查看。重组页面时保留已有标题 ID；格式调整不应改变命令和配置值。

开发者指南使用 `developer-guide` 容器，为正文、表格和折叠模板提供限定范围的样式。JSX 元素与 Markdown 内容之间应保留空行。

## 构建与预览

使用符合 `package.json` 要求的 Node.js 版本及仓库锁文件。

```sh
npm ci
npm run lint
npm run build
npm run serve -- --port 3000
```

构建包含两种语言。预览修改页面的中英文、默认版及 Next 版本，并检查桌面与窄屏手机布局：标题、表格、代码块、链接、键盘焦点和折叠区域都应可用。

仓库 lint 脚本排除了本地化文档，因此还需要直接检查修改的 Markdown/MDX，并处理影响这些页面的构建警告。

## 评审与发布

PR 中提供修改页面的路径、必要截图及验证结果。遵循 ASF 品牌规范，确保第三方素材的许可兼容。

本地构建只生成预览文件。合并到 `docusaurus` 后，仓库部署工作流才会发布网站。宣称内容已上线前，应检查部署结果和线上页面。下载链接必须指向已批准并发布的制品，参见[发布指南](../release-guide/release-guide_dev.md)。

</div>
