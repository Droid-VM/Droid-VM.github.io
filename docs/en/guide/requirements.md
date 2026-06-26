# Requirements

Before installing DroidVM, make sure your device meets the following conditions.

## Hardware Requirements

- **SoC**: Qualcomm Snapdragon 8 Gen 3 (SM8650) or newer
  - **Qualcomm Snapdragon 8 Elite** (SM8750) recommended
  - **Gunyah Hypervisor** must be enabled
- **Virtualization device node**: any one of the following must exist
  - `/dev/gunyah` — Qualcomm Gunyah (recommended)
  - `/dev/kvm` — Linux KVM
  - `/dev/gzvm` — MediaTek GenieZone

::: tip About Other Chips
DroidVM's hardware acceleration depends on a hypervisor device node. If your device has none of the nodes above, you can still try the **software emulation (soft)** backend, but performance will drop significantly and it is not recommended for daily use.
:::

## System Requirements

- **Android 13** (API 33) or higher
- **Root access**: Magisk, KernelSU, APatch, or a similar tool
- **All files access permission** (granted during initial setup)

## Checking Device Support

After installing and opening DroidVM, the [Initial Setup wizard](/en/guide/setup) will automatically detect:

1. Whether Root access was obtained successfully
2. Whether the SoC model is on the Gunyah support list
3. Whether a virtualization device node (`/dev/gunyah`, `/dev/kvm`, `/dev/gzvm`) exists

You can also manually check the virtualization nodes on a rooted device:

```bash
su
ls -l /dev/gunyah /dev/kvm /dev/gzvm
```

As long as any one of these files exists, your device has the corresponding virtualization capability.

![Initial Setup - virtualization detection](/screenshots/setup-virtualization.png)

> 📷 *Screenshot placeholder: The "Check virtualization support" step in the Initial Setup wizard*

## Storage Space

VM images are usually large (a Linux desktop distribution typically needs about 4–20 GB). Make sure your device has plenty of free storage space. The default image storage directory is `Internal storage/DroidVM`.
