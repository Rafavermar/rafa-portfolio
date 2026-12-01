---
kind: "oss"
order: 4
year: 2026
title: "Fabric semantic-model ops"
description: "Repeatable automation that extends a Direct Lake semantic model in Microsoft Fabric from tables discovered in a Data Warehouse."
descriptionEs: "Automatización repetible que amplía un modelo semántico Direct Lake en Microsoft Fabric a partir de las tablas de un Data Warehouse."
context: "Public pattern for operating Direct Lake semantic models programmatically."
problem: "Adding tables to a Direct Lake model by hand does not scale, and incomplete model states and compatibility levels break automation."
solution: "Discovers tables and columns, builds metadata, adds tables, partitions and relationships, then refreshes and validates the model at each checkpoint, safe to rerun."
stack:
  - Microsoft Fabric
  - Direct Lake
  - Python
  - Semantic Link
links:
  - label: "GitHub repository"
    url: "https://github.com/Rafavermar/ms-fabric-semantic-model-ops"
tags:
  - Microsoft Fabric
  - Power BI
  - Automation
featured: true
---

The workflow is validation-driven: compatibility level, provisioning and recovery from incomplete states matter as much as adding metadata by code.
