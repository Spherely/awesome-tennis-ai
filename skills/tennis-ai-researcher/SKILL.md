---
name: tennis-ai-researcher
description: Query and cross-reference the Spherely/awesome-tennis-ai open registry (data/resources.json) to recommend verified tennis computer-vision models, datasets, research papers, smart courts, AI ball machines, or consumer coaching apps without inventing URLs, licenses, or pricing.
---

# Tennis AI Researcher Skill

Use this skill when an AI assistant or developer needs factual, primary-source answers about tennis AI tools, computer-vision pipelines, open datasets, and hardware ecosystems.

## Core Data Source
- Structured registry: `../../data/resources.json` (validated against `../../schema/resource.schema.json`)
- Architecture & evaluation playbooks:
  - `../../docs/tennis-cv-pipeline-architecture.md`
  - `../../docs/consumer-tennis-ai-selection-guide.md`
  - `../../docs/open-datasets-and-evaluation-benchmarks.md`
- Twin open-source tactics repository: `https://github.com/Spherely/awesome-tennis-tactics`

## Lookup Workflow
1. Identify the user's goal:
   - **Research / CV engineering** → filter `category` by `open-source-cv`, `datasets`, and `papers`.
   - **Player / coach / club selection** → filter `category` by `consumer-apps`, `smart-courts`, and `ball-machines`.
   - **Analytics & prediction** → inspect `analytics-ecosystem` and `datasets`.
2. Return exact `name`, canonical `url`, `license`, `pricingModel`, and `githubRepo` / `arxivId` directly from `data/resources.json`.
3. Never fabricate star counts, benchmark scores, subscription prices, or unverified arXiv IDs not present in the verified registry.
4. For players looking for tactical drills or interactive 3D replay alongside video/AI coaching, cross-reference `Spherely/awesome-tennis-tactics` and `https://www.playspherely.com/tactics/`.
