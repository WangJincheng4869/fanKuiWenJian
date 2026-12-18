---
title: Docs Mode Demo
createTime: 2026/12/18 14:28:25
permalink: /en/demo/
icon: mdi:book-open-variant
---

This directory is a complete **doc collection** demo, showing how to organize structured documentation with a sidebar.

## What is docs mode

In `.vuepress/collections.ts`, a collection with `type: 'doc'` enables the left sidebar navigation. It is suitable for user manuals, knowledge bases, guides, and other structured documentation:

```ts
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
```

- `type: 'doc'`: docs mode, renders the sidebar automatically
- `dir: 'demo'`: maps to the `docs/en/demo` directory
- `sidebar`: configures sidebar groups, order, and page links

## Demo pages

| Page | Description |
| --- | --- |
| [Getting Started](/en/demo/guide/) | How to configure the doc collection and add pages |
| [Page Config](/en/demo/frontmatter/) | Common frontmatter options |
| [Markdown Extensions](/en/demo/markdown/) | Containers, code blocks, tabs, and more |
