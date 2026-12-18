---
pageLayout: home
title: BasicPaperCloud 用户手册
config:
  - type: hero
    full: true
    effect: light-fall
    forceDark: true
    hero:
      name: BasicPaperCloud
      tagline: 用户手册
      text: 一份专注于产品使用说明的文档站点
      actions:
        - theme: brand
          text: 快速开始 →
          link: /demo/guide/
        - theme: alt
          text: 页面配置
          link: /demo/frontmatter/
        - theme: alt
          text: Markdown 扩展
          link: /demo/markdown/
  - type: features
    features:
      - title: 文档模式
        icon: twemoji:open-book
        details: 基于文档集合与侧边栏导航，适合产品手册、知识库等成体系的文档
      - title: 响应式布局
        icon: twemoji:laptop-computer
        details: 适配移动设备、PC 与平板
      - title: 开箱即用
        icon: twemoji:rocket
        details: 零配置开箱即用，丰富的自定义配置
      - title: 多语言
        icon: twemoji:balance-scale
        details: 内置中文、英文两套站点，还可以自定义添加更多语言
      - title: 双色主题
        icon: twemoji:cityscape
        details: 支持浅色 / 深色主题，包括代码高亮
      - title: 侧边栏导航
        icon: twemoji:straight-ruler
        details: 手动配置分组与顺序，也可以根据目录结构自动生成
      - title: 搜索
        icon: twemoji:magnifying-glass-tilted-right
        details: 支持本地搜索，快速定位文档内容
      - title: 侧边大纲
        icon: twemoji:scroll
        details: 自动生成页面目录大纲，支持自定义显示层级
      - title: Markdown 增强
        icon: twemoji:writing-hand-light-skin-tone
        details: GitHub 警报、代码块标题与行高亮、代码选项卡等增强语法
  - type: image-text
    title: 功能
    description: 内置丰富的文档功能，满足产品手册的一般需求。
    image: /images/plume-1.svg
    list:
      - title: 侧边栏
        description: 手动配置分组与顺序，也可以使用 auto 根据目录结构自动生成。
      - title: 大纲导航
        description: 自动提取页面标题生成右侧大纲，可配置显示的标题层级。
      - title: 搜索
        description: 支持基于 minisearch 的本地搜索，快速定位文档内容。
      - title: 多语言
        description: 中英文两套独立站点，按 / 与 /en/ 路径自动切换。
      - title: 代码
        description: 代码复制、文件名标题、行号、行高亮、代码选项卡等。
      - title: 资源支持
        description: 图片、Iconify 图标、外部链接预览与多种 Markdown 增强语法。
  - type: text-image
    title: 文档
    description: 只启用文档模式，专注于成体系的文档内容。
    image: /images/plume-3.svg
    list:
      - title: 文档集合
        description: "以 type: 'doc' 声明集合，目录与导航结构清晰。"
      - title: 侧边栏
        description: 支持分组、多层嵌套与自动生成，轻松管理多级文档。
      - title: 页面配置
        description: 通过 Frontmatter 配置标题、路径、徽标、图标与草稿状态。
  - type: image-text
    title: Markdown 增强
    description: 在常规 Markdown 语法的基础上提供丰富的增强能力。
    image: /images/plume-2.svg
    list:
      - title: GitHub 警报
        description: 使用 > [!NOTE]、[!TIP]、[!WARNING] 等语法突出提示信息。
      - title: 代码块
        description: 支持标题、行号、行高亮与折叠，让示例更易读。
      - title: 选项卡
        description: "使用 ::: tabs 与 ::: code-tabs 组织多段内容与多语言示例。"
      - title: 折叠面板
        description: "使用 ::: details 收起次要内容，保持页面整洁。"
  - type: custom
---

<div style="max-width: 960px;margin:0 auto;" class="home-custom-content">

### 使用

使用以下命令安装依赖并启动本地开发服务。

::: code-tabs
@tab pnpm
```sh
pnpm install
pnpm docs:dev
```

@tab npm
```sh
npm install
npm run docs:dev
```

@tab yarn
```sh
yarn
yarn docs:dev
```
:::

### 构建与预览

```sh
pnpm docs:build
pnpm docs:preview
```

### 更多

- [快速开始](/demo/guide/)
- [页面配置](/demo/frontmatter/)
- [Markdown 扩展](/demo/markdown/)
- [VuePress 文档](https://vuepress.vuejs.org/)
- [Plume 主题文档](https://theme-plume.vuejs.press/)

</div>
