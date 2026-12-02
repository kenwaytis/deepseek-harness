---
kind: upgrade-guide
description: The Linux fork moves ChatGPT subscription login out of the built-in OpenAI provider into a separately installed plugin.
---

# ChatGPT subscription plugin in the Linux fork

English | [中文](guide.zh.md)

## Change

The Linux fork no longer provides `providers.openai.auth: chatgpt` or the built-in subscription card. OpenAI API-key configuration remains native. The replacement plugin uses a distinct `paidax-chatgpt` route and neither imports nor removes old credentials.

## Migration

1. Before upgrading, stop using the old subscription route as a default. In the Desktop profile or other layer that sets `llm-pi-ai.config.providers.openai`, remove the old subscription-only profile if it contains `auth: chatgpt`. Do not remove an independent API-key configuration. Do not assume old `openai` sessions will use the new subscription route.
2. Install the `@paidax/dsh-chatgpt` bundle in the Desktop profile. Open **Settings → Models**, use the plugin's ChatGPT sign-in and complete authorization in the browser. Verify the account model list before selecting a model.
3. Select a `paidax-chatgpt` model for new tasks and for each existing session that should use the subscription. Fast is off by default and can be enabled for individual models in the plugin card. Historical messages and credentials are not rewritten.
