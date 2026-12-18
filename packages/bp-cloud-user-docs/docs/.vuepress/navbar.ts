/**
 * @see https://theme-plume.vuejs.press/config/navigation/ 查看文档了解配置详情
 *
 * Navbar 配置文件，它在 `.vuepress/plume.config.ts` 中被导入。
 */

import { defineNavbarConfig } from 'vuepress-theme-plume';

export const zhNavbar = defineNavbarConfig([
  { text: '首页', link: '/', icon: 'mdi:home-outline' },
  { text: '文档', link: '/demo/', icon: 'mdi:book-open-outline' },
]);

export const enNavbar = defineNavbarConfig([
  { text: 'Home', link: '/en/', icon: 'mdi:home-outline' },
  { text: 'Docs', link: '/en/demo/', icon: 'mdi:book-open-outline' },
]);
