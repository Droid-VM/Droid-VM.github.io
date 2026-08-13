# DroidVM 使用文档

基于 [VitePress](https://vitepress.dev/) 构建的 DroidVM 用户使用文档站点。

## 本地开发

```bash
pnpm install          # 安装依赖
pnpm run docs:dev     # 启动开发服务器（默认 http://localhost:5173）
```

## 构建与预览

```bash
pnpm run docs:build     # 构建静态站点到 docs/.vitepress/dist
pnpm run docs:preview   # 预览构建产物
```

## 目录结构

```
DroidVM-Docs/
├── docs/
│   ├── .vitepress/
│   │   └── config.mts          # 站点配置（导航、侧边栏、搜索等）
│   ├── public/
│   │   └── screenshots/        # 图片资源（截图占位图，需替换为真实截图）
│   ├── index.md                # 首页（简体中文）
│   ├── en/                     # 英文文档（结构与 guide/ 一一对应）
│   └── guide/                  # 文档正文
│       ├── introduction.md     # 项目简介
│       ├── requirements.md     # 环境要求
│       ├── installation.md     # 安装与构建
│       ├── setup.md            # 首次设置
│       ├── quick-start.md      # 快速上手
│       ├── vm-create.md        # 创建与编辑虚拟机
│       ├── vm-manage.md        # 管理与控制虚拟机
│       ├── vmpkg.md            # 导出与导入虚拟机包
│       ├── display.md          # 图形显示
│       ├── console.md          # 终端控制台
│       ├── disk.md             # 磁盘管理
│       ├── network.md          # 网络管理
│       ├── agent.md            # Linux Agent 操作
│       ├── hugepage.md         # 大页内存
│       ├── settings.md         # 应用设置
│       ├── logs.md             # 运行日志
│       └── faq.md              # 常见问题
└── package.json
```

## 替换截图

`docs/public/screenshots/` 目录中目前是自动生成的**占位图**。请按 [该目录的 README](docs/public/screenshots/README.md) 中的文件名清单，用真实截图（PNG）覆盖同名文件即可，无需修改任何 Markdown。
