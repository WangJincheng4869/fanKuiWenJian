---
title: 快速开始
createTime: 2026/12/18 14:28:25
permalink: /demo/guide/
icon: mdi:compass-outline
---

## 目录结构

```text
docs/
├── .vuepress/
│   ├── collections.ts   # 集合（collection）定义
│   ├── navbar.ts        # 顶部导航
│   ├── plume.config.ts  # 主题配置
│   └── config.ts        # VuePress 配置
└── demo/                # 文档集合目录
    ├── README.md        # /demo/
    ├── guide.md         # /demo/guide/
    ├── frontmatter.md   # /demo/frontmatter/
    └── markdown.md      # /demo/markdown/
```

## 注册文档集合

在 `docs/.vuepress/collections.ts` 中使用 `defineCollection` 声明文档集合：

```ts
import { defineCollection, defineCollections } from 'vuepress-theme-plume'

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

export const zhCollections = defineCollections([zhDemoDoc])
```

## 新增一篇文档

1. 在 `docs/demo/` 下新建 Markdown 文件
2. 如需自定义访问路径，在 Frontmatter 中填写 `permalink`
3. 将页面链接加入 `collections.ts` 的 `sidebar` 配置

> [!TIP]
> 如果不想手动维护侧边栏，可以把 `sidebar` 改为 `'auto'`，主题会根据目录结构自动生成侧边栏。

## 侧边栏分组

`sidebar` 既可以是字符串数组，也可以是带分组的对象数组：

```ts
sidebar: [
  {
    text: '开始',
    icon: 'mdi:rocket-launch-outline',
    items: ['', 'guide'],
  },
  {
    text: '示例',
    icon: 'mdi:book-open-page-variant-outline',
    items: ['frontmatter', 'markdown'],
  },
]
```

侧边栏分组与页面都可以设置图标：分组在 `collections.ts` 的 `sidebar` 中配置 `icon`，页面则在自己的 Frontmatter 中配置 `icon`（支持 Iconify 图标名或图片地址）。

字符串项为相对集合根目录的文件名（省略 `.md`），`''` 表示集合首页 `README.md`。
