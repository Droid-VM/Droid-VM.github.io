---
layout: home

hero:
  name: "DroidVM"
  text: "Virtual Machine Manager on Android"
  tagline: With support for Qualcomm Gunyah, MediaTek GenieZone, and Linux KVM, create and manage lightweight virtual machines directly on your phone and enjoy near-native performance
  image:
    src: /screenshots/logo.png
    alt: DroidVM
  actions:
    - theme: brand
      text: Quick Start
      link: /en/guide/quick-start
    - theme: alt
      text: Introduction
      link: /en/guide/introduction
    - theme: alt
      text: GitHub
      link: https://github.com/Droid-VM/DroidVM

features:
  - icon: 🖥️
    title: Multi-Backend Support
    details: Supports both the crosvm and QEMU virtual machine backends, capable of booting Linux or Windows (UEFI boot).
  - icon: 🎮
    title: GPU Acceleration
    details: "Supports VirGL, GfxStream, and 2D software rendering, offering three display methods: native display, VNC, and external screen casting."
  - icon: 💾
    title: Powerful Disk Management
    details: Create, convert, clone, resize, and optimize disk images; supports qcow2 snapshots, backing images, LXC image import, and online downloads.
  - icon: 🌐
    title: Virtual Bridge Network
    details: Built-in virtual bridge with support for NAT, DHCP, STP, VLAN, and IPv4/IPv6, with configurable port forwarding.
  - icon: 📁
    title: Shared Directory
    details: Share folders between the host and the virtual machine via VirtFS (9p / virtiofs).
  - icon: ⌨️
    title: Full Terminal
    details: A complete ANSI/xterm serial console experience based on the Termux terminal library.
  - icon: 📦
    title: VM Packaging & Migration
    details: Export a VM together with its disks, boot files, and network config into a single .vmpkg file, then share it and import it on another device.
---

::: tip Tip
DroidVM requires **Root access** and a device with hardware virtualization enabled (`/dev/gunyah`, `/dev/gzvm`, or `/dev/kvm` present). For the full environment requirements, see [Requirements](/en/guide/requirements).
:::
