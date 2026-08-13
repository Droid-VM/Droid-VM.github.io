---
layout: home

hero:
  name: "DroidVM"
  text: "Android 上的虚拟机管理器"
  tagline: 支持高通 Gunyah、联发科 GenieZone 与 Linux KVM，在手机上直接创建和管理轻量级虚拟机，享受接近原生的性能
  image:
    src: /screenshots/logo.png
    alt: DroidVM
  actions:
    - theme: brand
      text: 快速上手
      link: /guide/quick-start
    - theme: alt
      text: 项目简介
      link: /guide/introduction
    - theme: alt
      text: GitHub
      link: https://github.com/Droid-VM/DroidVM

features:
  - icon: 🖥️
    title: 多后端支持
    details: 同时支持 crosvm 与 QEMU 两种虚拟机后端，可启动 Linux 或 Windows（UEFI 引导）。
  - icon: 🎮
    title: GPU 加速
    details: 支持 VirGL、GfxStream 与 2D 软件渲染，提供原生显示、VNC 与外接屏投屏三种显示方式。
  - icon: 💾
    title: 强大的磁盘管理
    details: 创建、转换、克隆、调整大小、优化磁盘镜像；支持 qcow2 快照、增量镜像、LXC 镜像导入与在线下载。
  - icon: 🌐
    title: 虚拟桥接网络
    details: 内置虚拟网桥，支持 NAT、DHCP、STP、VLAN 与 IPv4/IPv6，可配置端口转发。
  - icon: 📁
    title: 共享目录
    details: 通过 VirtFS（9p / virtiofs）在宿主机与虚拟机之间共享文件夹。
  - icon: ⌨️
    title: 完整终端
    details: 基于 Termux 终端库，提供完整的 ANSI/xterm 串口控制台体验。
  - icon: 📦
    title: 虚拟机打包迁移
    details: 把虚拟机连同磁盘、引导文件与网络配置导出为单个 .vmpkg 包，可分享并在其它设备上导入。
---

::: tip 提示
DroidVM 需要 **Root 权限**，以及已启用硬件虚拟化的设备（存在 `/dev/gunyah`、`/dev/gzvm` 或 `/dev/kvm`）。完整环境要求请参阅 [环境要求](/guide/requirements)。
:::
