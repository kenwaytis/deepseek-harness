---
kind: upgrade-guide
description: "The Linux Desktop fork removes the Computers panel and SSH remote-work profile entries."
---

# SSH remote work leaves the Linux Desktop branch

English | [中文](guide.zh.md)

## Change

The Linux Desktop fork no longer starts or reconnects to computers through the Computers panel. Web and Desktop use the standard filesystem and workspace navigation. This does not remove the [upstream POSIX SSH plugins](../../../subsystems/ssh.md). Existing SSH Session logs stay readable and are not converted to local Sessions.

## Migration

1. In the Web or Desktop profile's `cordis.patch.yml` and any overlays, remove custom operations targeting `remote-work` or `remote-work-client`. Move local filesystem options from `remote-work.config.localFilesystem` to the `fs-sandbox` row's `config`. Shipped profiles already mount `fs-sandbox`.
2. Keep the original data if you need it. Continue old remote Sessions using a build that supports their original SSH remote-work format. Do not replace a stored `dsh-ssh://` address with a local path.
3. Start the profile and open a local Workspace. The Computers panel is absent, and new Sessions run in local directories.
