---
kind: "oss"
order: 3
year: 2026
title: "AI Cost Guard"
description: "Local-first gateway for AI coding agents: budget checks, rule-based command guardrails and metadata-only usage logging."
descriptionEs: "Pasarela local para agentes de programación con IA: control de presupuesto, reglas de seguridad para comandos y registro de uso solo con metadatos."
context: "Open-source tool for developers who use coding agents such as Cline and Claude Code in VS Code."
problem: "Agent usage and spend are often invisible until a bill or quota error appears, and agents can request secrets or waste tokens on huge contexts."
solution: "A small CLI and local proxy between the coding agent and the configured model provider, with editable YAML rules, a local SQLite budget store and a reversible install."
stack:
  - Python
  - CLI
  - Proxy
  - SQLite
  - YAML
links:
  - label: "GitHub repository"
    url: "https://github.com/Rafavermar/ai-costguard"
tags:
  - AI
  - LLM
  - FinOps
  - Developer tools
featured: true
---

AI Cost Guard is deliberately small: it does not replace the agent or the model provider. It makes agent usage more observable, more constrained and easier to reason about.
