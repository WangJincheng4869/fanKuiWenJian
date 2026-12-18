# basic-paper-cloud-用户手册

网站使用 [vuepress](https://vuepress.vuejs.org/) 和 [vuepress-theme-plume](https://github.com/pengzhanbo/vuepress-theme-plume) 构建，仅使用文档模式（`type: 'doc'`），没有博客功能。

这份说明面向第一次编写本手册的同学：按下面的步骤操作，几分钟就能新增一篇文档。

## 环境准备

- Node.js `^22.12.0` 或 `>=24.0.0`
- pnpm

```sh
# 安装依赖
pnpm install
# 启动开发服务，修改文档会自动刷新
pnpm docs:dev
```

启动后在浏览器打开终端输出的地址（默认 `http://localhost:8080`）。

## 新增一篇文档（三步）

### 1. 新建 Markdown 文件

在 `docs/demo/` 下新建 `my-first-page.md`，英文版在 `docs/en/demo/` 下新建同名文件。

文件开头必须写 Frontmatter，用来设置标题和访问路径：

```md
---
title: 我的第一篇文档
permalink: /demo/my-first-page/
---

## 第一个小节

这里是正文内容。

## 第二个小节

更多内容……
```

- `title`：页面标题，显示在侧边栏、导航和浏览器标签页
- `permalink`：页面访问路径，中文必须以 `/demo/` 开头，英文必须以 `/en/demo/` 开头
- 正文标题从 `##` 开始，不要写 `#`，页面标题由 `title` 提供

### 2. 注册到侧边栏

打开 `docs/.vuepress/collections.ts`，把文件名（不带 `.md`）加入 `sidebar`：

```ts
sidebar: [
  {
    text: '开始',
    items: ['', 'guide', 'my-first-page'],
  },
  {
    text: '示例',
    items: ['frontmatter', 'markdown'],
  },
]
```

`''` 表示集合首页 `README.md`。分组与条目的顺序就是侧边栏的显示顺序。如果不想手动维护侧边栏，可以把 `sidebar` 改成 `'auto'`，主题会根据目录结构自动生成。

### 3. 查看效果

保存文件后浏览器会自动刷新，访问 `/demo/my-first-page/` 即可看到新页面。提交前建议执行一次 `pnpm docs:build` 确认构建通过。

## 目录结构

```text
docs/
├── .vuepress/
│   ├── config.ts        # VuePress 配置
│   ├── plume.config.ts  # 主题配置
│   ├── collections.ts   # 文档集合与侧边栏配置（常改）
│   └── navbar.ts        # 顶部导航（常改）
├── demo/                # 中文文档（要写的内容在这里）
│   ├── README.md
│   ├── guide.md
│   ├── frontmatter.md
│   └── markdown.md
└── en/
    ├── README.md
    └── demo/            # 英文文档
```

## 编写约定

- 内部链接统一写成 permalink 绝对路径，如 `[快速开始](/demo/guide/)`，不要写 `./guide.md`
- 中英文页面保持同名、同结构，两边都要添加
- 想给侧边栏或页面加图标时，在 Frontmatter 中写 `icon: mdi:home-outline`（Iconify 图标名），分组图标在 `collections.ts` 的 `sidebar` 中配置
- 草稿页面在 Frontmatter 中加 `draft: true`，生产构建时自动隐藏
- 不需要侧边栏的独立页面，在 Frontmatter 中加 `sidebar: false`
- 图片放到 `docs/.vuepress/public/`，用 `/图片名.png` 引用
- 新建页面后启动 `pnpm docs:dev` 检查实际显示效果

## 常用语法

### GitHub 警报（优先使用）

```md
> [!NOTE]
> 普通说明

> [!TIP]
> 提示信息

> [!IMPORTANT]
> 重要信息

> [!WARNING]
> 警告信息

> [!CAUTION]
> 危险信息
```

### 折叠面板

```md
::: details 点击展开
折叠起来的内容
:::
```

### 代码块

````md
```ts title="example.ts" :line-numbers {2}
const a = 1
const b = 2
```
````

在语言后添加 `title="文件名"` 可设置标题，`:line-numbers` 显示行号，`{2}` 高亮指定行。

### 选项卡

```md
::: tabs
@tab 第一步
内容一

@tab 第二步
内容二
:::
```

### 多语言代码选项卡

````md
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
````

### 表格

```md
| 列 1 | 列 2 |
| --- | --- |
| 内容 | 内容 |
```

完整示例可直接查看示例文档：[快速开始](./docs/demo/guide.md)、[页面配置](./docs/demo/frontmatter.md)、[Markdown 扩展](./docs/demo/markdown.md)。

## 常用命令

```sh
pnpm docs:dev      # 启动开发服务（写文档时用）
pnpm docs:build    # 构建生产包（提交前验证）
pnpm docs:preview  # 本地预览构建结果
pnpm vp-update     # 更新 vuepress 和主题
```

## 常见问题

- **页面 404**：检查 `permalink` 是否填写正确、是否以 `/demo/` 或 `/en/demo/` 开头
- **侧边栏没有出现新页面**：检查 `collections.ts` 的 `sidebar` 是否加入了文件名（不带 `.md`）
- **链接跳转失败**：统一写成目标页面 `permalink` 的绝对路径
- **中文改了英文没改**：中英文是两套独立文件，需要分别维护

## 文档

- [vuepress](https://vuepress.vuejs.org/)
- [vuepress-theme-plume](https://theme-plume.vuejs.press/)
