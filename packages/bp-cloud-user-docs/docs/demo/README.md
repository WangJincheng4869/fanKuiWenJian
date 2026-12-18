---
title: 文档模式示例
createTime: 2026/12/18 14:28:25
permalink: /demo/
icon: mdi:book-open-variant
---

本目录是一个 **文档模式（doc collection）** 完整示例，展示如何通过侧边栏导航组织成体系的文档。

## 什么是文档模式

在 `.vuepress/collections.ts` 中，`type: 'doc'` 的集合会为页面启用左侧侧边栏导航，适合产品手册、知识库、指南等结构化成体系的文档：

```ts
const zhDemoDoc = defineCollection({
  type: 'doc',
  dir: 'demo',
  linkPrefix: '/demo',
  title: '文档示例',
  sidebar: [
    { text: '开始', items: ['', 'guide'] },
    { text: '示例', items: ['frontmatter', 'markdown'] },
  ],
})
```

- `type: 'doc'`：文档模式，自动显示侧边栏
- `dir: 'demo'`：对应 `docs/demo` 目录
- `sidebar`：控制侧边栏的分组、顺序与页面链接

## 示例页面

| 页面 | 说明 |
| --- | --- |
| [快速开始](/demo/guide/) | 文档集合的配置方式与新增页面步骤 |
| [页面配置](/demo/frontmatter/) | 常用的 Frontmatter 配置项 |
| [Markdown 扩展](/demo/markdown/) | 提示容器、代码块、选项卡等语法 |
