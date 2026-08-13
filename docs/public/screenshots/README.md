# 截图资源目录

本目录用于存放文档中引用的截图与图标。文档里所有 `/screenshots/xxx.png` 形式的图片都从这里读取（VitePress 的 `public/` 目录会映射到站点根路径 `/`）。中英文文档共享同一套截图。

## 图片状态清单

✅ = 已用真机（ADB）截取的真实截图　｜　⬜ = 仍为占位图，待补充

| 状态 | 文件名 | 用途 | 出现页面 |
| --- | --- | --- | --- |
| ✅ | `logo.png` | 站点 Logo / 首页图标（应用真实图标） | 首页、导航栏 |
| ✅ | `main.png` | App 主界面 | 项目简介 |
| ✅ | `vm-create.png` | 创建/编辑虚拟机界面 | 快速上手、创建虚拟机 |
| ✅ | `vm-info.png` | 虚拟机详情页 | 管理与控制虚拟机 |
| ✅ | `disk-list.png` | 磁盘列表 | 磁盘管理 |
| ✅ | `disk-add.png` | 添加磁盘菜单 | 快速上手 |
| ✅ | `disk-operation.png` | 磁盘操作（详情页操作按钮） | 磁盘管理 |
| ✅ | `disk-import.png` | 发行版镜像下载 | 磁盘管理 |
| ✅ | `disk-snapshot.png` | 磁盘快照标签 | 磁盘管理 |
| ✅ | `agent-password.png` | 修改密码表单 | Agent 操作 |
| ✅ | `network-list.png` | 网络列表 | 网络管理 |
| ✅ | `network-edit.png` | 网络创建/编辑 | 网络管理 |
| ✅ | `hugepage.png` | HugePage 管理 | 大页内存 |
| ✅ | `logs.png` | 运行日志界面 | 运行日志 |
| ⬜ | `home.png` | 首页（守护进程卡片 + 概览卡片） | 项目简介 |
| ⬜ | `settings.png` | 设置标签页整体 | 应用设置 |
| ⬜ | `vm-list-menu.png` | 虚拟机列表长按菜单 | 管理与控制虚拟机 |
| ⬜ | `vmpkg-export.png` | 导出虚拟机为包（磁盘勾选 + 压缩方式） | 导出与导入虚拟机包 |
| ⬜ | `vmpkg-import.png` | 导入虚拟机包（包信息 + 网络导入方式） | 导出与导入虚拟机包 |
| ⬜ | `hugepage-acquire.png` | 获取 v1/v2/v3 按钮与池占用条 | 大页内存 |
| ⬜ | `setup.png` | 首次设置向导整体 | 首次设置 |
| ⬜ | `setup-virtualization.png` | 虚拟化检测步骤 | 环境要求 |
| ⬜ | `setup-storage.png` | 文件访问权限授予 | 首次设置 |
| ⬜ | `vm-info` 之外的 `display-vnc.png` | VNC 显示界面 | 快速上手、图形显示 |
| ⬜ | `display-native.png` | 原生显示界面 | 图形显示 |
| ⬜ | `display-presentation.png` | 外接屏投屏 | 图形显示 |
| ⬜ | `console.png` | 终端控制台 | 终端控制台 |
| ⬜ | `agent.png` | Agent 操作进度终端 | Agent 操作 |
| ⬜ | `network-info.png` | 网络信息/状态 | 网络管理 |

## 待补充图片说明

以下图片仍为占位图，因为需要特定运行状态，本次未截取：

- **`setup*.png`**：首次设置向导。设备已完成初始化，无法在不重置状态的前提下重新触发向导。
- **`display-*.png` / `console.png` / `agent.png`**：需要一台**正在运行**的虚拟机才能截取（VNC 显示、原生显示、投屏、串口控制台、Agent 操作进度）。
- **`network-info.png`**：需要一个**已创建**的桥接网络。
- **`home.png` / `settings.png` / `vm-list-menu.png`**：随时可截，只是本次尚未补。
- **`vmpkg-*.png`**：需要一台**已停止**的虚拟机（导出要求停机），以及一个现成的 `.vmpkg` 文件（导入页）。
- **`hugepage-acquire.png`**：需要已安装并加载 `gh-hugepage-reserve` 模块，最好在获取过程中截，能同时拍到进度。

补图时直接用真实截图（PNG）覆盖对应同名文件即可，无需修改任何 Markdown。建议截图分辨率与现有真机截图一致（竖屏，约 1264×2780）。

## 生成占位图

新增页面时可以先用脚本生成一张占位图，避免图片 404：

```bash
node scripts/gen-placeholder.mjs <文件名> "<标签文字>"
# 例：node scripts/gen-placeholder.mjs settings.png "SETTINGS"
```

标签文字仅支持 ASCII 大写字母、数字与 `-` `.` `/` 空格。
