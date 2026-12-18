---
title: Markdown Extensions
createTime: 2026/12/18 14:28:25
permalink: /en/demo/markdown/
icon: mdi:language-markdown
---

This page demonstrates common Markdown extensions built into the theme.

## GitHub Alerts

Prefer GitHub-style alerts:

> [!NOTE]
> This is a note.

> [!TIP]
> This is a tip.

> [!WARNING] Custom Title
> This is a warning.

> [!CAUTION]
> This requires caution.

Supported types are `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, and `CAUTION`, with an optional custom title after the type.

## Collapsible Panel

::: details Click to expand
This is collapsible content.
:::

## Code Blocks

```ts title="example.ts" :line-numbers {2}
export function greet(name: string) {
  return `Hello, ${name}!`
}
```

Code blocks support file titles, line numbers, and highlighted lines via `title="file"`, `:line-numbers`, and `{2}`.

## Code Tabs

:::: code-tabs
@tab pnpm
```sh
pnpm docs:dev
```

@tab npm
```sh
npm run docs:dev
```
::::

## Tabs

::: tabs
@tab Step 1
Create a Markdown file under `docs/en/demo`.

@tab Step 2
Add the page link to `sidebar` in `collections.ts`.
:::

## Syntax Overview

| Syntax | Effect |
| --- | --- |
| `> [!TIP]` | GitHub alert |
| `::: details` | Collapsible panel |
| `::: tabs` | Tabs |
