---
title: Page Config
createTime: 2026/12/18 14:28:25
permalink: /en/demo/frontmatter/
icon: mdi:file-document-edit-outline
---

This page introduces common frontmatter options in docs mode.

## Basic Info

```md
---
title: Page Title
createTime: 2026/12/18 14:28:25
permalink: /en/demo/frontmatter/
icon: mdi:file-document-edit-outline
---
```

| Option | Type | Description |
| --- | --- | --- |
| `title` | `string` | Page title, shown in sidebar, navigation, and browser tab |
| `permalink` | `string` | Custom page route |
| `createTime` | `string \| false` | Creation time, set to `false` to hide |
| `badge` | `string` | Badge next to the title, e.g. `badge: New` |
| `icon` | `string` | Icon, accepts Iconify names (e.g. `mdi:home`) or image URLs |

## Page Layout

| Option | Type | Description |
| --- | --- | --- |
| `pageLayout` | `'doc' \| 'home' \| ...` | Page layout, defaults to `'doc'` for docs |
| `sidebar` | `string \| false` | Set to `false` to hide the sidebar on this page |
| `aside` | `boolean \| 'left'` | Outline position, `false` hides the outline |
| `outline` | `number \| [number, number] \| 'deep'` | Heading levels in outline, defaults to `[2, 3]` |
| `navbar` | `boolean` | Whether to show the top navigation |
| `draft` | `boolean` | When `true`, the page is only visible in dev mode |

## Examples

- Standalone page without sidebar: add `sidebar: false` to frontmatter
- Show deep outline: add `outline: deep` to frontmatter
- Mark as draft: add `draft: true` to frontmatter
