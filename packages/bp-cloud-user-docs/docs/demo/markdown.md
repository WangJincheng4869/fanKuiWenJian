---
title: Markdown 扩展
createTime: 2026/12/18 14:28:25
permalink: /demo/markdown/
icon: mdi:language-markdown
---

本页展示主题内置的常用 Markdown 扩展语法。

## GitHub 警报

优先使用 GitHub 风格的警报语法：

> [!NOTE]
> 这是一条普通说明。

> [!TIP]
> 这是一条提示信息。

> [!WARNING] 自定义标题
> 这是一条警告信息。

> [!CAUTION]
> 这是一条需要谨慎处理的信息。

支持的标题类型有 `NOTE`、`TIP`、`IMPORTANT`、`WARNING`、`CAUTION`，类型后可接自定义标题。

## 折叠面板

::: details 点击展开
这是一段可折叠的内容。
:::

## 代码块

```ts title="example.ts" :line-numbers {2}
export function greet(name: string) {
  return `Hello, ${name}!`;
}
```

代码块支持文件名标题、行号与高亮行：在语言后添加 `title="文件名"`、`:line-numbers`、`{2}` 即可。

## 代码选项卡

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

## 选项卡

::: tabs
@tab 第一步
在 `docs/demo` 下新建 Markdown 文件。

@tab 第二步
在 `collections.ts` 的 `sidebar` 中添加页面链接。
:::

## 语法一览

| 语法          | 效果        |
| ------------- | ----------- |
| `> [!TIP]`    | GitHub 警报 |
| `::: details` | 折叠面板    |
| `::: tabs`    | 选项卡      |
