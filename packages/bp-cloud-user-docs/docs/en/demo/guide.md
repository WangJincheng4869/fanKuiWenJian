---
title: Getting Started
createTime: 2026/12/18 14:28:25
permalink: /en/demo/guide/
icon: mdi:compass-outline
---

## Directory Structure

```text
docs/
├── .vuepress/
│   ├── collections.ts   # collection definitions
│   ├── navbar.ts        # top navigation
│   ├── plume.config.ts  # theme config
│   └── config.ts        # VuePress config
└── demo/                # doc collection directory
    ├── README.md        # /en/demo/
    ├── guide.md         # /en/demo/guide/
    ├── frontmatter.md   # /en/demo/frontmatter/
    └── markdown.md      # /en/demo/markdown/
```

## Register a Doc Collection

Declare the doc collection with `defineCollection` in `docs/.vuepress/collections.ts`:

```ts
import { defineCollection, defineCollections } from 'vuepress-theme-plume'

const enDemoDoc = defineCollection({
  type: 'doc',
  dir: 'demo',
  linkPrefix: '/demo',
  title: 'Docs Demo',
  sidebar: [
    { text: 'Getting Started', items: ['', 'guide'] },
    { text: 'Examples', items: ['frontmatter', 'markdown'] },
  ],
})

export const enCollections = defineCollections([enDemoDoc])
```

## Add a New Page

1. Create a Markdown file under `docs/en/demo/`
2. Set `permalink` in frontmatter if you want a custom route
3. Add the page link to `sidebar` in `collections.ts`

> [!TIP]
> If you prefer not to maintain the sidebar manually, set `sidebar: 'auto'` and the theme will generate it from the directory structure.

## Sidebar Groups

`sidebar` can be a string array or an array of grouped objects:

```ts
sidebar: [
  {
    text: 'Getting Started',
    icon: 'mdi:rocket-launch-outline',
    items: ['', 'guide'],
  },
  {
    text: 'Examples',
    icon: 'mdi:book-open-page-variant-outline',
    items: ['frontmatter', 'markdown'],
  },
]
```

Both sidebar groups and pages support icons: set `icon` on groups in `sidebar` inside `collections.ts`, and set `icon` in each page's frontmatter (Iconify icon names or image URLs are supported).

String items are file names relative to the collection root (without `.md`), and `''` refers to the collection index `README.md`.
