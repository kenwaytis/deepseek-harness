---
kind: upgrade-guide
description: Linux Fork 将内置 OpenAI 路由的 ChatGPT 订阅登录移至单独安装的插件。
---

# Linux Fork 的 ChatGPT 订阅插件

[English](guide.md) | 中文

## 变更

Linux Fork 不再提供 `providers.openai.auth: chatgpt` 和内置订阅卡片。OpenAI API key 配置保持原生。替代插件使用独立的 `paidax-chatgpt` 路由，不导入或删除旧凭据。

## 迁移

1. 升级前先取消旧订阅路由的默认选择。在声明 `llm-pi-ai.config.providers.openai` 的 Desktop profile 或其他配置层中，如果旧配置包含 `auth: chatgpt`，移除该订阅专用配置。不要删除独立配置的 API key。旧 `openai` 会话不会自动转到新的订阅来源。
2. 在 Desktop profile 安装 `@paidax/dsh-chatgpt` 组合包。打开**设置 → 模型**，使用插件的 ChatGPT 登录入口，在浏览器中完成授权。确认账户模型列表可见后再选择模型。
3. 新任务和需要使用订阅的已有会话都选择 `paidax-chatgpt` 下的模型。Fast 默认关闭，可在插件卡片中按模型开启。历史消息和凭据不会被改写。
