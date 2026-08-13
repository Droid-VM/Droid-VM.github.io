import { defineConfig } from 'vitepress'

// ---- 简体中文 导航 / 侧边栏 ----
const zhNav = [
  { text: '首页', link: '/' },
  { text: '指南', link: '/guide/introduction' },
  { text: '功能', link: '/guide/vm-create' },
  {
    text: '资源',
    items: [
      { text: 'GitHub 仓库', link: 'https://github.com/Droid-VM/DroidVM' },
      { text: '版本发布', link: 'https://github.com/Droid-VM/DroidVM/releases' },
      { text: 'Wiki', link: 'https://github.com/Droid-VM/DroidVM/wiki' },
    ],
  },
]

const zhSidebar = [
  {
    text: '开始使用',
    collapsed: false,
    items: [
      { text: '项目简介', link: '/guide/introduction' },
      { text: '环境要求', link: '/guide/requirements' },
      { text: '安装与构建', link: '/guide/installation' },
      { text: '首次设置', link: '/guide/setup' },
      { text: '快速上手', link: '/guide/quick-start' },
    ],
  },
  {
    text: '虚拟机',
    collapsed: false,
    items: [
      { text: '创建与编辑虚拟机', link: '/guide/vm-create' },
      { text: '管理与控制虚拟机', link: '/guide/vm-manage' },
      { text: '导出与导入虚拟机包', link: '/guide/vmpkg' },
      { text: '图形显示', link: '/guide/display' },
      { text: '终端控制台', link: '/guide/console' },
    ],
  },
  {
    text: '存储与网络',
    collapsed: false,
    items: [
      { text: '磁盘管理', link: '/guide/disk' },
      { text: '网络管理', link: '/guide/network' },
    ],
  },
  {
    text: '高级功能',
    collapsed: false,
    items: [
      { text: 'Linux Agent 操作', link: '/guide/agent' },
      { text: '大页内存（HugePage）', link: '/guide/hugepage' },
      { text: '应用设置', link: '/guide/settings' },
      { text: '运行日志', link: '/guide/logs' },
    ],
  },
  {
    text: '其他',
    collapsed: false,
    items: [{ text: '常见问题 FAQ', link: '/guide/faq' }],
  },
]

// ---- English nav / sidebar ----
const enNav = [
  { text: 'Home', link: '/en/' },
  { text: 'Guide', link: '/en/guide/introduction' },
  { text: 'Features', link: '/en/guide/vm-create' },
  {
    text: 'Resources',
    items: [
      { text: 'GitHub Repository', link: 'https://github.com/Droid-VM/DroidVM' },
      { text: 'Releases', link: 'https://github.com/Droid-VM/DroidVM/releases' },
      { text: 'Wiki', link: 'https://github.com/Droid-VM/DroidVM/wiki' },
    ],
  },
]

const enSidebar = [
  {
    text: 'Getting Started',
    collapsed: false,
    items: [
      { text: 'Introduction', link: '/en/guide/introduction' },
      { text: 'Requirements', link: '/en/guide/requirements' },
      { text: 'Installation & Build', link: '/en/guide/installation' },
      { text: 'Initial Setup', link: '/en/guide/setup' },
      { text: 'Quick Start', link: '/en/guide/quick-start' },
    ],
  },
  {
    text: 'Virtual Machines',
    collapsed: false,
    items: [
      { text: 'Create & Edit a VM', link: '/en/guide/vm-create' },
      { text: 'Manage & Control VMs', link: '/en/guide/vm-manage' },
      { text: 'Export & Import VM Packages', link: '/en/guide/vmpkg' },
      { text: 'Graphical Display', link: '/en/guide/display' },
      { text: 'Terminal Console', link: '/en/guide/console' },
    ],
  },
  {
    text: 'Storage & Network',
    collapsed: false,
    items: [
      { text: 'Disk Management', link: '/en/guide/disk' },
      { text: 'Network Management', link: '/en/guide/network' },
    ],
  },
  {
    text: 'Advanced',
    collapsed: false,
    items: [
      { text: 'Linux Agent Operations', link: '/en/guide/agent' },
      { text: 'Huge Pages', link: '/en/guide/hugepage' },
      { text: 'App Settings', link: '/en/guide/settings' },
      { text: 'Runtime Logs', link: '/en/guide/logs' },
    ],
  },
  {
    text: 'More',
    collapsed: false,
    items: [{ text: 'FAQ', link: '/en/guide/faq' }],
  },
]

// DroidVM 使用文档站点配置（多语言）
export default defineConfig({
  title: 'DroidVM',
  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: true,

  head: [['meta', { name: 'theme-color', content: '#3c8772' }]],

  themeConfig: {
    logo: '/screenshots/logo.png',
    socialLinks: [{ icon: 'github', link: 'https://github.com/Droid-VM/DroidVM' }],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
              },
            },
          },
        },
      },
    },
  },

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      description: '支持高通 Gunyah、联发科 GenieZone 与 Linux KVM 的 Android 虚拟机管理器 · 使用文档',
      themeConfig: {
        nav: zhNav,
        sidebar: { '/guide/': zhSidebar },
        outline: { level: [2, 3], label: '本页目录' },
        docFooter: { prev: '上一页', next: '下一页' },
        lastUpdatedText: '最后更新',
        returnToTopLabel: '返回顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '主题',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        footer: {
          message: '基于 GNU GPL v3.0 许可证发布',
          copyright: 'Copyright © 2024-present DroidVM',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      description: 'An Android virtual machine manager supporting Qualcomm Gunyah, MediaTek GenieZone, and Linux KVM · Documentation',
      themeConfig: {
        nav: enNav,
        sidebar: { '/en/guide/': enSidebar },
        outline: { level: [2, 3], label: 'On this page' },
        footer: {
          message: 'Released under the GNU GPL v3.0 License',
          copyright: 'Copyright © 2024-present DroidVM',
        },
      },
    },
  },
})
