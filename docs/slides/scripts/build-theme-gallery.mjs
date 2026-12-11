import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";

const ARCHIVE_DIR = "archive/aws-in-depth";
const ARCHIVE_DECK_PATTERN = /^(\d+)-(.+)-slides\.md$/;

const deckGroups = [
  { id: "architecture", title: "Landscape, architecture, and use cases" },
  { id: "semantics", title: "Semantics and knowledge" },
];

const activeDecks = [
  {
    file: "hyperscaler-overview.md",
    source: "current/hyperscaler-overview.md",
    group: "architecture",
    tags: ["Overview", "Multi-cloud"],
    title: "Cloud Data and AI Stacks",
    output: "hyperscaler-overview.html",
    description:
      "How AWS, Databricks, Google Cloud, IBM, and Microsoft build the same data and AI stack, where they differ, and where a customer-owned graph fits.",
  },
  {
    file: "aws-main-services.md",
    source: "current/aws-main-services.md",
    group: "architecture",
    tags: ["AWS", "Bedrock", "AgentCore"],
    title: "AWS Main Services",
    output: "aws-main-services.html",
    description:
      "The main AWS products behind each layer of the data and AI stack, from S3 Tables and Neptune to Bedrock, AgentCore, Amazon Quick, and Kiro, and where Neo4j plugs in.",
  },
  {
    file: "aws-neo4j-finance-overview.md",
    source: "current/aws-neo4j-finance-overview.md",
    group: "architecture",
    tags: ["Fraud", "GraphRAG", "MCP"],
    title: "Neo4j + AWS: Grounding Generative AI in Graph Data",
    output: "aws-neo4j-finance-overview.html",
    description:
      "A fraud-investigation overview of Neo4j on AWS: connected context, Virtual Graph, Amazon Quick over MCP, GraphRAG agents, and agent memory.",
  },
  {
    file: "fraud-data-architecture.md",
    source: "current/fraud-data-architecture.md",
    group: "architecture",
    tags: ["Fraud", "Architecture"],
    title: "Fraud Data Architecture",
    output: "fraud-data-architecture.html",
    description:
      "How AWS transaction evidence and Neo4j connected context work together to expose a fraud ring.",
  },
  {
    file: "gds-vs-neptune-analytics.md",
    source: "current/gds-vs-neptune-analytics.md",
    group: "architecture",
    tags: ["GDS", "Neptune", "Graph ML"],
    title: "Neo4j vs. Amazon Neptune",
    output: "gds-vs-neptune-analytics.html",
    description:
      "Neo4j and Amazon Neptune compared on ecosystem and AI integration, architecture, pricing, security, and openCypher compatibility, then on graph algorithms, embeddings, and predictive ML, with a fraud detection pipeline built on each platform.",
  },
  {
    file: "neocarta-slides-v2.md",
    source: "current/neocarta-slides-v2.md",
    group: "semantics",
    tags: ["Semantics", "Metadata"],
    title: "Neocarta: A Semantic Map for Enterprise Data",
    output: "neocarta-slides-v2.html",
    description:
      "How Neocarta connects metadata in Neo4j and turns it into context for agents, with a query example and optional technical detail.",
  },
  {
    file: "neosemantics.md",
    source: "current/neosemantics.md",
    group: "semantics",
    tags: ["Semantics", "RDF"],
    title: "Neosemantics: Bringing RDF Semantics Into Neo4j",
    output: "neosemantics.html",
    description:
      "How Neosemantics imports, maps, validates, reasons over, and exports RDF with Neo4j, with concrete graph examples in the technical appendix.",
  },
  {
    file: "enterprise-knowledge-layer.md",
    source: "current/enterprise-knowledge-layer.md",
    group: "semantics",
    tags: ["Semantics", "Governance"],
    title: "Enterprise Knowledge Layer",
    output: "enterprise-knowledge-layer.html",
    description:
      "How a shared, governed Knowledge Layer gives every agent the same business meaning, source routing, policy, and decision traces.",
  },
];

const THEME_ARGS = [
  "--theme-set",
  "themes/finance.css",
  "--theme-set",
  "themes/graph-lakehouse.css",
];

const REPO_URL = "https://github.com/neo4j-partners/aws-starter";

const resources = [
  {
    label: "Starter kit",
    title: "AWS Bedrock AgentCore Starter Kit",
    description:
      "The starter kit deploys the Neo4j MCP server to Amazon Bedrock AgentCore behind an OAuth2 Gateway. Its samples show several ways for AI agents to call that server.",
    links: [
      {
        name: "Demos",
        href: `${REPO_URL}/tree/main/demos`,
        snippet:
          "End-to-end GraphRAG demos for an aircraft fleet, fraud investigation, and SEC filings.",
      },
      {
        name: "Integrations",
        href: `${REPO_URL}/tree/main/integrations`,
        snippet:
          "Connections from Databricks Unity Catalog and Neo4j Aura Agents to the graph.",
      },
      {
        name: "Patterns",
        href: `${REPO_URL}/tree/main/patterns`,
        snippet:
          "An OAuth2 Gateway with a Lambda interceptor that enforces role-based access.",
      },
    ],
    actions: [{ text: "View on GitHub", href: REPO_URL }],
  },
  {
    label: "Workshop",
    title: "GraphRAG with Neo4j on AWS: From Search to Grounded Agents",
    description:
      "Build a hotel booking agent that answers from a connected graph. You deploy its tools and the agent to AgentCore, then add graph memory in Neo4j.",
    tags: [
      "6 modules",
      "Hands-on notebooks",
      "Bedrock AgentCore",
      "MCP",
      "Graph memory",
      "Basic Python",
    ],
    actions: [
      {
        text: "Open workshop",
        href: "https://neo4j-partners.github.io/neo4j-hotel-booking-agent-workshop/neo4j-hotel-booking-agent-workshop/1.0/index.html",
      },
      {
        text: "Source code",
        href: "https://github.com/neo4j-partners/neo4j-hotel-booking-agent-workshop",
      },
    ],
  },
];

const archiveDescriptions = {
  "01-neo4j-for-agentic-ai-slides.md":
    "Neo4j for agentic AI: managed graph database, GraphRAG retrieval, and the path from retrievers to agents.",
  "02-aircraft-data-model-slides.md":
    "Aircraft digital-twin property graph and a dual analytics-and-graph data architecture.",
  "03-graphrag-and-retrievers-slides.md":
    "GraphRAG retrieval patterns, vector search, vector Cypher retrieval, and text-to-Cypher.",
  "04-neo4j-on-aws-slides.md":
    "Neo4j on Amazon Bedrock AgentCore, including the MCP server, Gateway, and runtime architecture.",
};

const archiveTitles = {
  "01-neo4j-for-agentic-ai-slides.md": "Neo4j for Agentic AI",
  "02-aircraft-data-model-slides.md": "The Aircraft Data Model",
  "03-graphrag-and-retrievers-slides.md": "GraphRAG and Retrievers",
  "04-neo4j-on-aws-slides.md": "Neo4j on AWS Bedrock AgentCore",
};

const archiveDecks = readdirSync(ARCHIVE_DIR)
  .filter((name) => ARCHIVE_DECK_PATTERN.test(name))
  .sort()
  .map((file) => {
    const [, order, slug] = file.match(ARCHIVE_DECK_PATTERN);
    const fallbackTitle = slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    const title = archiveTitles[file] ?? fallbackTitle;

    return {
      file,
      source: join(ARCHIVE_DIR, file),
      order,
      title,
      output: join("archive", file.replace(/\.md$/, ".html")),
      description: archiveDescriptions[file] ?? `${title} slide deck.`,
    };
  });

const decks = [...activeDecks, ...archiveDecks];
const requested = process.argv[2] ?? "all";
const selected =
  requested === "all"
    ? decks
    : decks.filter(
        (deck) => deck.file === requested || deck.output === requested,
      );

if (selected.length === 0) {
  console.error(`Unknown deck: ${requested}`);
  console.error(
    `Available decks: ${decks.map((deck) => deck.file).join(", ")}, all`,
  );
  process.exit(1);
}

rmSync("build", { force: true, recursive: true });
mkdirSync("build", { recursive: true });

for (const deck of selected) {
  const output = join("build", deck.output);
  mkdirSync(dirname(output), { recursive: true });
  execFileSync(
    "marp",
    [
      deck.source,
      "-o",
      output,
      "--html",
      "--allow-local-files",
      ...THEME_ARGS,
    ],
    { stdio: "inherit" },
  );
}

for (const deck of selected) {
  if (!deck.source.startsWith("current/")) {
    continue;
  }

  for (const asset of localImageAssets(deck.source)) {
    const destination = join(dirname(join("build", deck.output)), asset.href);
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(asset.source, destination);
  }
}

const archiveImagesDir = join(ARCHIVE_DIR, "images");
if (
  archiveDecks.some((deck) => selected.includes(deck)) &&
  existsSync(archiveImagesDir)
) {
  cpSync(archiveImagesDir, join("build", "archive", "images"), {
    recursive: true,
  });
}

writeFileSync(join("build", ".nojekyll"), "");

if (requested === "all") {
  copyFileSync(
    join("build", "aws-neo4j-finance-overview.html"),
    join("build", "slides.html"),
  );

  for (const deck of activeDecks) {
    execFileSync(
      "marp",
      [
        deck.source,
        "-o",
        join("build", thumbnailPath(deck)),
        "--image",
        "png",
        "--image-scale",
        "0.5",
        "--html",
        "--allow-local-files",
        ...THEME_ARGS,
      ],
      { stdio: "inherit" },
    );
  }

  writeFileSync(join("build", "index.html"), renderIndex());
}

function thumbnailPath(deck) {
  return join("thumbnails", deck.output.replace(/\.html$/, ".png"));
}

function localImageAssets(source) {
  const sourceDirectory = dirname(source);
  const markdown = readFileSync(source, "utf8");
  const assets = new Map();
  const imagePattern = /!\[[^\]]*\]\(([^)\s]+)(?:\s+[^)]*)?\)/g;

  for (const match of markdown.matchAll(imagePattern)) {
    const href = match[1].replace(/[?#].*$/, "");

    if (!href || /^(?:[a-z][a-z\d+.-]*:|\/\/|\/|#)/i.test(href)) {
      continue;
    }

    const asset = join(sourceDirectory, href);
    if (!existsSync(asset)) {
      throw new Error(`Image referenced by ${source} was not found: ${href}`);
    }
    assets.set(href, { href, source: asset });
  }

  return assets.values();
}

function renderIndex() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>AWS + Neo4j Presentations</title>
    <style>
      :root {
        color-scheme: light;
        --ink: #172033;
        --muted: #5b6678;
        --line: #d9e0ea;
        --accent: #0f766e;
        --accent-2: #2563eb;
        --surface: #ffffff;
        --bg: #f8fafc;
      }

      * { box-sizing: border-box; }

      body {
        background:
          linear-gradient(90deg, var(--accent) 0 10px, transparent 10px),
          var(--bg);
        color: var(--ink);
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        margin: 0;
      }

      main {
        margin: 0 auto;
        max-width: 1080px;
        padding: 72px 24px 64px 42px;
      }

      h1 {
        font-size: clamp(36px, 6vw, 64px);
        line-height: 1;
        margin: 0 0 16px;
      }

      h2 {
        font-size: 26px;
        margin: 52px 0 8px;
      }

      p {
        color: var(--muted);
        font-size: 19px;
        line-height: 1.5;
        margin: 0;
        max-width: 760px;
      }

      .section-intro { font-size: 16px; }

      .eyebrow {
        color: var(--accent);
        font-size: 24px;
        font-weight: 800;
        letter-spacing: 0.08em;
        margin-bottom: 14px;
        text-transform: uppercase;
      }

      .decks {
        display: grid;
        gap: 16px;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        margin: 24px 0 0;
      }

      .deck-card {
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: 8px;
        color: inherit;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        text-decoration: none;
        transition: border-color 120ms ease, transform 120ms ease;
      }

      .deck-thumb {
        aspect-ratio: 16 / 9;
        border-bottom: 1px solid var(--line);
        display: block;
        object-fit: cover;
        width: 100%;
      }

      .deck-body {
        display: flex;
        flex: 1;
        flex-direction: column;
        padding: 16px 20px 20px;
      }

      .deck-body .tags {
        margin-top: auto;
        padding-top: 16px;
      }

      .deck-card:hover {
        border-color: var(--accent-2);
        transform: translateY(-2px);
      }

      .deck-order {
        color: var(--accent);
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 0.1em;
        text-transform: uppercase;
      }

      .deck-card strong {
        color: var(--ink);
        display: block;
        font-size: 19px;
        margin: 0 0 8px;
      }

      .deck-desc {
        color: var(--muted);
        display: block;
        font-size: 15px;
        line-height: 1.45;
      }

      .resources {
        display: grid;
        gap: 16px;
        align-items: start;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        margin: 24px 0 0;
      }

      .resource-card {
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        padding: 20px;
      }

      .resource-card strong {
        color: var(--ink);
        display: block;
        font-size: 19px;
        margin: 6px 0 8px;
      }

      .resource-links {
        list-style: none;
        margin: 16px 0 0;
        padding: 0;
      }

      .resource-links li {
        border-top: 1px solid var(--line);
        padding: 10px 0;
      }

      .resource-links a {
        color: var(--accent-2);
        font-weight: 700;
        text-decoration: none;
      }

      .resource-links a:hover { text-decoration: underline; }

      .resource-links span {
        color: var(--muted);
        display: block;
        font-size: 14px;
        line-height: 1.45;
        margin-top: 2px;
      }

      .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 16px 0 0;
      }

      .tag {
        background: var(--bg);
        border: 1px solid var(--line);
        border-radius: 999px;
        color: var(--muted);
        font-size: 13px;
        font-weight: 600;
        padding: 4px 10px;
      }

      .card-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        margin-top: auto;
        padding-top: 16px;
      }

      .card-actions a {
        color: var(--accent);
        font-weight: 700;
        text-decoration: none;
      }

      .card-actions a:hover { text-decoration: underline; }
    </style>
  </head>
  <body>
    <main>
      <div class="eyebrow">Presentations</div>
      <h1>AWS + Neo4j</h1>
      <p>Presentations on grounded enterprise AI with Neo4j, from the cloud data and AI landscape to fraud investigation, semantics, and agent memory. The resources below link to starter code and a hands-on workshop.</p>

${renderGroups(deckGroups)}

      <section aria-labelledby="resources">
        <h2 id="resources">Code and workshops</h2>
        <p class="section-intro">Starter code and a hands-on workshop for building grounded agents with Neo4j on AWS.</p>
        <div class="resources">
${renderResources(resources)}
        </div>
      </section>
    </main>
  </body>
</html>
`;
}

function renderGroups(groups) {
  return groups
    .map(
      (group) => `      <section aria-labelledby="${group.id}">
        <h2 id="${group.id}">${escapeHtml(group.title)}</h2>
        <div class="decks">
${renderCards(activeDecks.filter((deck) => deck.group === group.id))}
        </div>
      </section>`,
    )
    .join("\n\n");
}

function renderCards(sectionDecks) {
  return sectionDecks
    .map(
      (deck) => `          <a class="deck-card" href="./${deck.output}">
            <img class="deck-thumb" src="./${thumbnailPath(deck)}" alt="" loading="lazy">
            <span class="deck-body">
              <strong>${escapeHtml(deck.title)}</strong>
              <span class="deck-desc">${escapeHtml(deck.description)}</span>
              <span class="tags">
${deck.tags.map((tag) => `                <span class="tag">${escapeHtml(tag)}</span>`).join("\n")}
              </span>
            </span>
          </a>`,
    )
    .join("\n");
}

function renderResources(items) {
  return items
    .map((item) => {
      const links = item.links
        ? `
            <ul class="resource-links">
${item.links
  .map(
    (link) => `              <li>
                <a href="${escapeHtml(link.href)}">${escapeHtml(link.name)}</a>
                <span>${escapeHtml(link.snippet)}</span>
              </li>`,
  )
  .join("\n")}
            </ul>`
        : "";
      const tags = item.tags
        ? `
            <div class="tags">
${item.tags.map((tag) => `              <span class="tag">${escapeHtml(tag)}</span>`).join("\n")}
            </div>`
        : "";
      const actions = item.actions
        .map(
          (action) =>
            `              <a href="${escapeHtml(action.href)}">${escapeHtml(action.text)} &rarr;</a>`,
        )
        .join("\n");

      return `          <div class="resource-card">
            <span class="deck-order">${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.title)}</strong>
            <span class="deck-desc">${escapeHtml(item.description)}</span>${links}${tags}
            <div class="card-actions">
${actions}
            </div>
          </div>`;
    })
    .join("\n");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
