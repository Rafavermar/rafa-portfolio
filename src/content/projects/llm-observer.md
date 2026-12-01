---
kind: "oss"
order: 2
year: 2026
descriptionEs: "MVP abierto de FinOps para LLM con identidad: uso y coste por identidad, ingiriendo solo metadatos por defecto."
title: "LLM Observer"
description: "Open-source MVP for identity-aware LLM FinOps, usage visibility and operational hygiene with metadata-only ingestion by default."
image: "/images/work/llm-observer.png"
context: "Open-source and extensible reference implementation documented on Medium and GitHub."
problem: "Companies need to understand who consumes LLM tokens, where cost originates and which usage patterns should improve without exporting prompts or provider credentials."
solution: "Built a customer-controlled LiteLLM gateway, FastAPI ingestion service, identity attribution, pricing and budget controls, deterministic hygiene rules, audit exports and a Docker-based dashboard."
stack:
  - LiteLLM
  - FastAPI
  - Python
  - PostgreSQL
  - Docker
  - Azure
  - Terraform
impact: "Validated the local product contract with 38 automated tests and an end-to-end UAT covering identity, virtual keys, metadata ingestion, pricing, budgets, reporting and readiness checks."
links:
  - label: "Medium article"
    url: "https://medium.com/@jr.vera.ma/building-llm-observer-an-open-mvp-for-identity-aware-llm-finops-a36f8688b3e6"
  - label: "GitHub repository"
    url: "https://github.com/Rafavermar/llm-observer"
tags:
  - LLM
  - AI
  - FinOps
  - Observability
  - LiteLLM
  - FastAPI
  - Docker
  - Terraform
featured: true
---

LLM Observer is an open product foundation rather than a hosted SaaS or an enterprise GA release. Real provider traffic, corporate identity integration and production cloud hardening remain environment-specific validation work.
