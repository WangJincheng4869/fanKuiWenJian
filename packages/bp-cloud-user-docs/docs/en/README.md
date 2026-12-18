---
pageLayout: home
title: BasicPaperCloud User Manual
config:
  - type: hero
    full: true
    effect: light-fall
    forceDark: true
    hero:
      name: BasicPaperCloud
      tagline: User Manual
      text: A documentation-only site for product usage guides
      actions:
        - theme: brand
          text: Getting Started →
          link: /en/demo/guide/
        - theme: alt
          text: Page Config
          link: /en/demo/frontmatter/
        - theme: alt
          text: Markdown Extensions
          link: /en/demo/markdown/
  - type: features
    features:
      - title: Docs Mode
        icon: twemoji:open-book
        details: >-
          Built on doc collections and sidebar navigation, ideal for manuals and
          knowledge bases
      - title: Responsive
        icon: twemoji:laptop-computer
        details: Adapts to mobile devices, PC, and tablets
      - title: Ready to Use
        icon: twemoji:rocket
        details: Works out of the box with rich customization options
      - title: Multi-language
        icon: twemoji:balance-scale
        details: >-
          Ships with Chinese and English sites, and supports adding more
          languages
      - title: Dark & Light
        icon: twemoji:cityscape
        details: Supports light and dark themes, including code highlighting
      - title: Sidebar Navigation
        icon: twemoji:straight-ruler
        details: >-
          Configure groups and order manually, or generate from the directory
          structure
      - title: Search
        icon: twemoji:magnifying-glass-tilted-right
        details: Local search to quickly find documentation content
      - title: Page Outline
        icon: twemoji:scroll
        details: >-
          Generates the page outline automatically with configurable heading
          levels
      - title: Markdown Extensions
        icon: twemoji:writing-hand-light-skin-tone
        details: GitHub alerts, code block titles and line highlights, tabs, and more
  - type: image-text
    title: Features
    description: Rich built-in documentation features for product manuals.
    image: /images/plume-1.svg
    list:
      - title: Sidebar
        description: >-
          Configure groups and order manually, or use auto to generate from the
          directory structure.
      - title: Outline
        description: >-
          Automatically extracts headings to build the page outline with
          configurable levels.
      - title: Search
        description: Local search powered by minisearch for quickly finding content.
      - title: Multi-language
        description: >-
          Separate Chinese and English sites switched automatically by / and
          /en/ paths.
      - title: Code
        description: Code copy, file titles, line numbers, line highlights, and code tabs.
      - title: Assets
        description: Images, Iconify icons, link previews, and various Markdown extensions.
  - type: text-image
    title: Docs
    description: Docs mode only, focused on well-structured documentation.
    image: /images/plume-3.svg
    list:
      - title: Doc Collections
        description: >-
          Declare collections with type: 'doc' for clear directory and
          navigation structure.
      - title: Sidebar
        description: >-
          Groups, nested items, and auto generation for managing multi-level
          docs.
      - title: Page Config
        description: Configure title, route, badge, icon, and draft status via frontmatter.
  - type: image-text
    title: Markdown Extensions
    description: Rich enhancements built on top of standard Markdown syntax.
    image: /images/plume-2.svg
    list:
      - title: GitHub Alerts
        description: Highlight notices with > [!NOTE], [!TIP], [!WARNING], and more.
      - title: Code Blocks
        description: >-
          Titles, line numbers, line highlights, and collapsing make examples
          easier to read.
      - title: Tabs
        description: >-
          Use ::: tabs and ::: code-tabs to organize content and multi-language
          examples.
      - title: Collapsible Panels
        description: 'Use ::: details to hide secondary content and keep pages clean.'
  - type: custom
createTime: 2026/12/18 14:56:23
permalink: /fvhchg4e/
---

<div style="max-width: 960px;margin:0 auto;" class="home-custom-content">

### Usage

Install dependencies and start the local dev server with the following commands.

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

### Build & Preview

```sh
pnpm docs:build
pnpm docs:preview
```

### More

- [Getting Started](/en/demo/guide/)
- [Page Config](/en/demo/frontmatter/)
- [Markdown Extensions](/en/demo/markdown/)
- [VuePress Docs](https://vuepress.vuejs.org/)
- [Plume Theme Docs](https://theme-plume.vuejs.press/)

</div>
