---
title: 页面配置
createTime: 2026/12/18 14:28:25
permalink: /demo/frontmatter/
icon: mdi:file-document-edit-outline
---

本页介绍文档模式常用的 Frontmatter 配置项。

## 基础信息

```md
---
title: 页面标题
createTime: 2026/12/18 14:28:25
permalink: /demo/frontmatter/
icon: mdi:file-document-edit-outline
---
```

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `title` | `string` | 页面标题，显示在侧边栏、导航与浏览器标签页 |
| `permalink` | `string` | 自定义页面访问路径 |
| `createTime` | `string \| false` | 创建时间，设为 `false` 可隐藏 |
| `badge` | `string` | 标题旁的徽标，例如 `badge: 新` |
| `icon` | `string` | 图标，支持 Iconify 名称（如 `mdi:home`）或图片地址 |

## 页面布局

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `pageLayout` | `'doc' \| 'home' \| ...` | 页面布局，文档页面默认为 `'doc'` |
| `sidebar` | `string \| false` | 设为 `false` 时隐藏当前页面的侧边栏 |
| `aside` | `boolean \| 'left'` | 大纲位置，`false` 隐藏大纲 |
| `outline` | `number \| [number, number] \| 'deep'` | 大纲显示的标题层级，默认 `[2, 3]` |
| `navbar` | `boolean` | 是否显示顶部导航 |
| `draft` | `boolean` | 设为 `true` 时仅在开发环境可见 |

## 示例

- 独立页面隐藏侧边栏：在 Frontmatter 中添加 `sidebar: false`
- 显示深层标题大纲：在 Frontmatter 中添加 `outline: deep`
- 标记草稿页面：在 Frontmatter 中添加 `draft: true`
