# 环境要求

在安装 DroidVM 之前，请确认你的设备满足以下条件。

## 硬件要求

- **SoC**：高通骁龙 8 Gen 3（SM8650）或更新的芯片
  - 推荐 **高通骁龙 8 Elite**（SM8750）
  - 需启用 **Gunyah Hypervisor**
- **虚拟化设备节点**：以下任意一个存在即可
  - `/dev/gunyah` — 高通 Gunyah（推荐）
  - `/dev/kvm` — Linux KVM
  - `/dev/gzvm` — 联发科 GenieZone

::: tip 关于其它芯片
DroidVM 的硬件加速依赖 hypervisor 设备节点。如果你的设备没有上述任何节点，仍可尝试 **软件模拟（soft）** 后端，但性能会大幅下降，不建议日常使用。
:::

## 系统要求

- **Android 13**（API 33）或更高版本
- **Root 权限**：Magisk、KernelSU、APatch 或类似工具
- **所有文件访问权限**（首次设置时授予）

## 检查设备是否支持

安装并打开 DroidVM 后，[首次设置向导](/guide/setup) 会自动检测：

1. 是否成功获取 Root 权限
2. SoC 型号是否在 Gunyah 支持列表中
3. 虚拟化设备节点（`/dev/gunyah`、`/dev/kvm`、`/dev/gzvm`）是否存在

你也可以在已 Root 的设备上手动检查虚拟化节点：

```bash
su
ls -l /dev/gunyah /dev/kvm /dev/gzvm
```

只要其中任意一个文件存在，说明设备具备相应的虚拟化能力。

![首次设置 - 虚拟化检测](/screenshots/setup-virtualization.png)

> 📷 *截图位置：首次设置向导中的「检查虚拟化支持」步骤*

## 存储空间

虚拟机镜像通常较大（一个 Linux 桌面发行版约需 4–20 GB）。请确保设备有充足的可用存储空间。默认镜像保存目录为 `内部存储/DroidVM`。
