# Contributing to Awesome Tennis AI

Thank you for helping maintain an accurate, source-verified open registry of tennis AI technology! Players, coaches, sports scientists, and computer-vision engineers are welcome to submit new tools, papers, datasets, or updates.

## Editorial & Verification Standards

Every entry in `data/resources.json` must satisfy these rules:
1. **Primary-source URL only**: Submit official project websites, GitHub repositories, arXiv/CVF papers, or publisher dataset pages — never aggregator re-uploads or affiliate links.
2. **Neutral, non-promotional summaries**: State clearly what the tool, model, dataset, or hardware actually does. Avoid superlatives, fabricated benchmarks, or unverified accuracy claims.
3. **No unverified pricing or currency symbols**: Record high-level `pricingModel` (`open-source`, `free`, `freemium`, `commercial`, `hardware`) without listing promotional monetary figures or currency codes that go stale quickly.
4. **Verified GitHub & arXiv metadata**: GitHub repositories must exist cleanly (`404`/`archived` items are rejected or clearly marked), and academic papers must match their canonical paper title and identifier.

## Two Ways to Contribute

### Option 1: Submit a Resource via GitHub Issue (Fastest)
1. Open **New Issue → [Submit a Tennis AI Resource](.github/ISSUE_TEMPLATE/submit-resource.yml)**.
2. Provide the exact name, primary URL, category, pricing/license model, and a concise technical summary.

### Option 2: Submit a Pull Request Directly
1. Fork this repository and add or update an entry in `data/resources.json` following `schema/resource.schema.json`.
2. Regenerate the 6-language READMEs and `llms.txt`, then validate locally:
   ```bash
   node scripts/generate-readmes.mjs
   node scripts/validate.mjs
   node scripts/verify-links.mjs
   ```
3. Open a PR summarizing what you added or updated and how you verified the primary source.

## Licensing
- Curated registry data, docs, SVG banner, and READMEs are licensed under **CC BY 4.0** (`LICENSE`).
- Schemas, validation/generation scripts, and AI agent skills are licensed under **MIT** (`LICENSE-CODE`).
