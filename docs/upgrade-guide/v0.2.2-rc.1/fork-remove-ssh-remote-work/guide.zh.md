---
kind: upgrade-guide
description: "Linux Desktop Fork 移除电脑面板和 SSH 远程工作配置条目。"
---

# Linux Desktop 分支移除 SSH 远程工作

[English](guide.md) | 中文

## 变更

Linux Desktop Fork 不再通过电脑面板启动或重连远程电脑。Web 和 Desktop 使用标准文件系统和工作区导航。[上游 POSIX SSH 插件](../../../subsystems/ssh.zh.md)不受影响。已有 SSH Session 日志仍可读取，不会转换为本机会话。

## 迁移

1. 在 Web 或 Desktop profile 的 `cordis.patch.yml` 及任何 overlay 中，移除针对 `remote-work` 或 `remote-work-client` 的自定义操作。将 `remote-work.config.localFilesystem` 下的本机文件系统选项移到 `fs-sandbox` 条目的 `config` 中。随附的 profile 已挂载 `fs-sandbox`。
2. 如仍需使用旧数据，请保留原始数据。使用支持原 SSH 远程工作格式的构建继续已有远程 Session。不要用本机路径替换已存储的 `dsh-ssh://` 地址。
3. 启动 profile 并打开本机 Workspace。电脑面板不会出现，新 Session 在本机目录中运行。
