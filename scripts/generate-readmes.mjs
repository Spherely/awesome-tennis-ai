import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES, CATEGORY_COPY, UI_COPY } from "./translations-i18n.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function escapeMd(text) {
  return String(text || "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function formatMeta(item) {
  if (typeof item.starsSnapshot === "number") {
    return `${item.starsSnapshot}★`;
  }
  if (item.arxivId) {
    return `arXiv:${item.arxivId}`;
  }
  if (item.year) {
    return `${item.year}`;
  }
  return "—";
}

function resolveSpherelyUrl(prefix, suffix) {
  if (suffix.startsWith("https://")) return suffix;
  return `https://www.playspherely.com${prefix}${suffix}`;
}

export function renderReadme(data, locale) {
  const ui = UI_COPY[locale.key];
  const catCopy = CATEGORY_COPY[locale.key];
  const sortedCats = [...data.categories].sort((a, b) => a.order - b.order);

  const langSwitcher = LOCALES.map((loc) =>
    loc.key === locale.key ? `**${loc.switchLabel}**` : `[${loc.switchLabel}](${loc.file})`
  ).join(" · ");

  const lines = [];
  lines.push(`<p align="center"><img src="assets/banner.png" alt="Awesome Tennis AI Banner" width="100%"/></p>`);
  lines.push("");
  lines.push(`# ${ui.title}`);
  lines.push("");
  lines.push(`> ${ui.subtitle}`);
  lines.push("");
  lines.push(`**${ui.badgeLine}**`);
  lines.push("");
  lines.push(langSwitcher);
  lines.push("");

  lines.push(`## ${ui.tocTitle}`);
  lines.push("");
  for (const cat of sortedCats) {
    const count = data.resources.filter((r) => r.category === cat.id).length;
    const label = catCopy[cat.id].title;
    lines.push(`- [${label}](#${cat.id}) (${count})`);
  }
  lines.push("");

  lines.push(`## ${ui.playbooksTitle}`);
  lines.push("");
  for (const [label, relPath] of ui.playbooks) {
    lines.push(`- [${label}](${relPath})`);
  }
  lines.push("");

  lines.push(`## ${ui.companionTitle}`);
  lines.push("");
  for (const [label, target] of ui.companionBullets) {
    lines.push(`- [${label}](${resolveSpherelyUrl(locale.spherelyPrefix, target)})`);
  }
  lines.push("");
  lines.push("---");
  lines.push("");

  for (const cat of sortedCats) {
    const items = data.resources.filter((r) => r.category === cat.id);
    const meta = catCopy[cat.id];
    lines.push(`<a id="${cat.id}"></a>`);
    lines.push("");
    lines.push(`## ${meta.title}`);
    lines.push("");
    lines.push(meta.intro);
    lines.push("");
    lines.push(`| ${ui.headers.name} | ${ui.headers.type} | ${ui.headers.access} | ${ui.headers.meta} | ${ui.headers.summary} |`);
    lines.push("| :--- | :--- | :--- | :--- | :--- |");
    for (const item of items) {
      const link = `[${escapeMd(item.name)}](${item.url})`;
      const access = `${item.pricingModel} · ${escapeMd(item.license)}`;
      lines.push(
        `| ${link} | \`${item.type}\` | ${access} | ${formatMeta(item)} | ${escapeMd(item.summary)} |`
      );
    }
    lines.push("");
  }

  lines.push(`## ${ui.contributingTitle}`);
  lines.push("");
  lines.push(ui.contributingCopy);
  lines.push("");

  return `${lines.join("\n").trimEnd()}\n`;
}

export function renderLlmsTxt(data) {
  const sortedCats = [...data.categories].sort((a, b) => a.order - b.order);
  const lines = [
    "# Spherely Awesome Tennis AI",
    "",
    "> Curated, primary-source-verified registry of tennis AI applications, smart courts, AI ball machines, open-source computer vision models, datasets, and research papers.",
    "",
    `- Updated: ${data.updatedAt}`,
    `- Registry Count: ${data.resources.length} verified resources across ${sortedCats.length} categories`,
    "- Data & Docs License: CC BY 4.0",
    "- Schema, Scripts & Skill License: MIT",
    "",
    "## Core Structured Files",
    "- [Canonical Resource Registry JSON](data/resources.json)",
    "- [JSON Schema](schema/resource.schema.json)",
    "- [Single-Camera CV Pipeline Architecture](docs/tennis-cv-pipeline-architecture.md)",
    "- [Consumer Tennis AI Selection Guide](docs/consumer-tennis-ai-selection-guide.md)",
    "- [Open Datasets & Benchmarks](docs/open-datasets-and-evaluation-benchmarks.md)",
    "- [Agent Skill: tennis-ai-researcher](skills/tennis-ai-researcher/SKILL.md)",
    "",
    "## Multi-Language READMEs",
  ];
  for (const loc of LOCALES) {
    lines.push(`- [${loc.switchLabel}](${loc.file})`);
  }
  lines.push("");
  lines.push("## Interactive Web Companions, Free Tools & Sister Repositories");
  lines.push("- [Best AI Tennis Apps Comparison (EN)](https://www.playspherely.com/guides/best-tennis-ai-apps/)");
  lines.push("- [Best AI Tennis Apps Comparison (ZH-Hans)](https://www.playspherely.com/zh-hans/guides/best-tennis-ai-apps/)");
  lines.push("- [Best AI Tennis Apps Comparison (ZH-Hant)](https://www.playspherely.com/zh-hant/guides/best-tennis-ai-apps/)");
  lines.push("- [Best AI Tennis Apps Comparison (JA)](https://www.playspherely.com/ja/guides/best-tennis-ai-apps/)");
  lines.push("- [Best AI Tennis Apps Comparison (ES)](https://www.playspherely.com/es/guides/best-tennis-ai-apps/)");
  lines.push("- [Best AI Tennis Apps Comparison (KO)](https://www.playspherely.com/ko/guides/best-tennis-ai-apps/)");
  lines.push("- [Free Racket Sports Web Tools Hub (EN)](https://www.playspherely.com/tools/)");
  lines.push("- [Free Racket Sports Web Tools Hub (ZH-Hans)](https://www.playspherely.com/zh-hans/tools/)");
  lines.push("- [Free Racket Sports Web Tools Hub (ZH-Hant)](https://www.playspherely.com/zh-hant/tools/)");
  lines.push("- [2026 Racket Sports Equipment Benchmark Study — 757 Models (EN)](https://www.playspherely.com/research/racket-specs-2026/)");
  lines.push("- [2026 Racket Sports Equipment Benchmark Study — 757 Models (ZH-Hans)](https://www.playspherely.com/zh-hans/research/racket-specs-2026/)");
  lines.push("- [2026 Racket Sports Equipment Benchmark Study — 757 Models (ZH-Hant)](https://www.playspherely.com/zh-hant/research/racket-specs-2026/)");
  lines.push("- [Tennis Racket Finder (319 Models)](https://www.playspherely.com/tennis/rackets/finder/)");
  lines.push("- [Tennis Lead Tape & Swingweight Calculator](https://www.playspherely.com/tools/tennis-lead-tape-calculator/)");
  lines.push("- [NTRP / UTR / DUPR Rating Converter](https://www.playspherely.com/tools/tennis-rating-converter/)");
  lines.push("- [Court Camera Position Calculator](https://www.playspherely.com/tools/court-camera-calculator/)");
  lines.push("- [Grand Slam 3D Courts Explorer](https://www.playspherely.com/tools/grand-slam-3d/)");
  lines.push("- [Interactive 3D Tactics Library](https://www.playspherely.com/tactics/)");
  lines.push("- [Spherely App Download (iOS, Android & HarmonyOS · 34 Languages)](https://www.playspherely.com/download/)");
  lines.push("- [Twin Open-Source Repo: Spherely/awesome-tennis-tactics](https://github.com/Spherely/awesome-tennis-tactics)");
  lines.push("- [Sister Open-Source Repo: Spherely/awesome-badminton-ai](https://github.com/Spherely/awesome-badminton-ai)");
  lines.push("- [4-Sport Interactive Tactics Engine: YoungGer/racket-sports-tactics-library](https://github.com/YoungGer/racket-sports-tactics-library)");
  lines.push("");

  for (const cat of sortedCats) {
    const items = data.resources.filter((r) => r.category === cat.id);
    lines.push(`## ${CATEGORY_COPY.en[cat.id].title} (${items.length})`);
    for (const item of items) {
      lines.push(`- [${item.name}](${item.url}) [${item.pricingModel}; ${item.license}]: ${item.summary}`);
    }
    lines.push("");
  }

  return `${lines.join("\n").trimEnd()}\n`;
}

export function generateAll() {
  const dataPath = path.join(ROOT, "data", "resources.json");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

  for (const locale of LOCALES) {
    const outPath = path.join(ROOT, locale.file);
    fs.writeFileSync(outPath, renderReadme(data, locale), "utf8");
  }

  const llmsPath = path.join(ROOT, "llms.txt");
  fs.writeFileSync(llmsPath, renderLlmsTxt(data), "utf8");

  return {
    readmes: LOCALES.map((l) => l.file),
    resourcesCount: data.resources.length,
    categoriesCount: data.categories.length,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const res = generateAll();
  console.log(`Generated ${res.readmes.length} READMEs + llms.txt (${res.resourcesCount} resources across ${res.categoriesCount} categories).`);
}
