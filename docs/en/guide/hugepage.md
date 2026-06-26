# Huge Pages (HugePage)

Huge Pages (2 MiB/page) reduce memory management overhead and improve VM performance. DroidVM reserves and manages a huge page pool through the `gh-hugepage-reserve` Magisk module.

![HugePage Management](/screenshots/hugepage.png)

> 📷 *Screenshot placeholder: HugePage management screen*

## Prerequisite: Install the Module

The huge page feature depends on the `gh-hugepage-reserve` Magisk module. If the module is not installed, a dialog appears when you open the screen, offering a **Download** button that opens GitHub to get it. After installing and rebooting, the feature becomes available.

## Configuration Options

| Item | Meaning |
| --- | --- |
| **Pool Size** | Target size of the reserved page pool (you can enter a unit; stored as page count). **Takes effect after reboot** |
| **Refill** | Manually trigger a pool refill |
| **Module Enable Toggle** | Enable / disable the module (takes effect after reboot) |
| **Stop (rmmod)** | Unload the kernel module (requires confirmation; releases all pre-allocated pages, affecting running VMs) |
| **Crash Warning Card** | Shown when the last boot crashed; tap to dismiss |

## Live Status

The screen refreshes the pool status every second:

- **Status**: current module status
- **Allocation count / Refill count**
- **Active VMs**: number of VMs currently using huge pages
- **Pool Available / Total**: page counts and corresponding capacity, with a progress bar showing usage

## Enabling in a VM

After reserving a huge page pool, enable the **Huge Pages** option in [Create/Edit VM → Basics tab](/en/guide/vm-create#tab-1-basics), and choose a suitable **pre-allocated huge page mode**:

- **Chunked (≤256 MiB, default)**: recommended; lends in chunks, good compatibility
- **Single**: lends the whole block at once
- **Disabled**: no pre-allocation

::: warning Note
- Changes to the pool size require a **device reboot** to take effect
- Unloading the module releases all reserved pages; running VMs that use huge pages may be affected
- Huge pages reserve physical memory from the system; reserving too much reduces available memory, so set it as needed
:::
