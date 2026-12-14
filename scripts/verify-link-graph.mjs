import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "src", "content", "posts-mdx");
const APP_DIR = path.join(ROOT, "src", "app");
const PAGES_DIR = path.join(ROOT, "src", "components", "pages");

const PILLAR_HUBS = ["/discipline", "/fitness", "/yoga", "/mindset"];
const SUPPORTIVE_PAGES = ["/discipline-system", "/digital-nomads", "/start-here"];
const KNOWN_STATIC_ROUTES = new Set([
  "/",
  "/about",
  "/blog",
  "/connect",
  "/digital-nomads",
  "/discipline",
  "/discipline-system",
  "/fitness",
  "/knowledge-index",
  "/mindset",
  "/recalibration",
  "/start",
  "/start-here",
  "/videos/yoga-mind-body-awareness",
  "/yoga",
  ...PILLAR_HUBS,
  ...SUPPORTIVE_PAGES,
]);

function cleanSlug(raw, fallbackFile) {
  const base = (raw || fallbackFile.replace(/\.mdx$/i, ""))
    .replace(/^["']|["']$/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const fm = match ? match[1] : "";
  const slug = fm.match(/^slug:\s*(.+)$/m)?.[1]?.trim();
  const title = fm.match(/^title:\s*(.+)$/m)?.[1]?.replace(/^["']|["']$/g, "").trim();
  const rawPillar = (
    fm.match(/^(?:pillar|category):\s*(.+)$/m)?.[1] ?? "discipline"
  )
    .replace(/^["']|["']$/g, "")
    .trim()
    .toLowerCase();

  const tagsMatch = fm.match(/^tags:\s*\[([^\]]*)\]/m);
  const tags = tagsMatch
    ? tagsMatch[1]
        .split(",")
        .map((t) => t.replace(/["'\s]/g, "").toLowerCase())
        .filter(Boolean)
    : [];

  return { slug, title, rawPillar, tags };
}

function normalizePillar(raw, slug, title) {
  if (["discipline", "fitness", "yoga", "mindset"].includes(raw)) return raw;
  const hay = `${slug} ${title}`.toLowerCase();
  if (/yoga|headstand|forearm|forward bending/.test(hay)) return "yoga";
  if (/fitness|workout|climbing|swimming/.test(hay)) return "fitness";
  if (/mindset|focus|attention|overthinking|clarity|stuck|overload|dharma/.test(hay)) return "mindset";
  return "discipline";
}

function inferTags(post) {
  if (post.tags.length > 0) return post.tags;
  const hay = `${post.slug} ${post.title}`.toLowerCase();
  const set = new Set();
  if (/nomad|travel|kedarnath|anywhere|while traveling/.test(hay)) set.add("travel");
  if (/habit|routine|consistency|showing up|outlast|discipline/.test(hay)) set.add("habits");
  if (/focus|attention|overthinking|clarity|overload|procrastinate/.test(hay)) set.add("focus");
  if (/workout|fitness|climbing|swimming|strength|exercise/.test(hay)) set.add("training");
  if (/yoga|headstand|forearm|forward bending|stress/.test(hay)) set.add("mobility-calm");
  if (/guide|comprehensive|how to|steps|start/.test(hay)) set.add("guide");
  return Array.from(set);
}

function walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, exts));
    else if (exts.some((ext) => entry.name.endsWith(ext))) out.push(full);
  }
  return out;
}

function normalizeInternalTarget(rawTarget) {
  if (!rawTarget || typeof rawTarget !== "string") return null;
  const trimmed = rawTarget.trim();
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("{")
  ) {
    return null;
  }
  const withoutHash = trimmed.split("#")[0].split("?")[0];
  if (!withoutHash.startsWith("/")) return null;
  if (withoutHash.length > 1 && withoutHash.endsWith("/")) {
    return withoutHash.slice(0, -1);
  }
  return withoutHash;
}

function extractInternalLinks(text) {
  const targets = [];
  const withoutImages = text.replace(/!\[[^\]]*\]\([^)]*\)/g, "");
  // JSX href="/..."
  for (const m of text.matchAll(/href=["'](\/[^"'#?]*)["']/g)) {
    const norm = normalizeInternalTarget(m[1]);
    if (norm) targets.push(norm);
  }
  // Markdown [label](/...)
  for (const m of withoutImages.matchAll(/\[[^\]]*\]\((\/[^)#?\s]*)\)/g)) {
    const norm = normalizeInternalTarget(m[1]);
    if (norm) targets.push(norm);
  }
  return targets;
}

if (!fs.existsSync(POSTS_DIR)) {
  console.error("Posts directory missing:", POSTS_DIR);
  process.exit(1);
}

const mdxFiles = fs
  .readdirSync(POSTS_DIR)
  .filter((f) => f.endsWith(".mdx"))
  .sort();

const posts = mdxFiles.map((file) => {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const fm = parseFrontmatter(raw);
  const slug = cleanSlug(fm.slug, file);
  const title = fm.title || slug;
  const pillar = normalizePillar(fm.rawPillar, slug, title);
  const post = { file, slug, title, pillar, tags: fm.tags, raw };
  post.effectiveTags = inferTags(post);
  return post;
});

const postRouteSet = new Set(posts.map((p) => `/blog/posts/${p.slug}`));
const validTargets = new Set([
  ...KNOWN_STATIC_ROUTES,
  ...postRouteSet,
  "/discipline/self-discipline-while-traveling",
  "/fitness/fitness-for-digital-nomads",
  "/mindset/mental-clarity-for-digital-nomads",
  "/yoga/yoga-for-digital-nomads",
]);

// Track incoming links per target route
const incomingLinks = new Map();
for (const route of [...postRouteSet, ...PILLAR_HUBS, ...SUPPORTIVE_PAGES]) {
  incomingLinks.set(route, new Set());
}

const brokenLinks = [];

function recordLink(sourceLabel, target) {
  const norm = normalizeInternalTarget(target);
  if (!norm) return;

  // Map legacy category routes to their canonical pillar hubs
  const resolved =
    norm === "/blog/category/discipline"
      ? "/discipline"
      : norm === "/blog/category/fitness"
        ? "/fitness"
        : norm === "/blog/category/yoga"
          ? "/yoga"
          : norm === "/blog/category/mindset"
            ? "/mindset"
            : norm;

  const isDynamicPost = resolved.startsWith("/blog/posts/");
  const isDynamicInsight = resolved.startsWith("/insights/");

  if (
    !validTargets.has(resolved) &&
    !isDynamicInsight &&
    !resolved.startsWith("/blog/category/")
  ) {
    brokenLinks.push({ source: sourceLabel, target: norm });
    return;
  }

  if (incomingLinks.has(resolved)) {
    incomingLinks.get(resolved).add(sourceLabel);
  } else if (isDynamicPost && postRouteSet.has(resolved)) {
    incomingLinks.get(resolved).add(sourceLabel);
  }
}

// 1. Simulate IntelligentLinkBlock + PillarHubLinksSection connections
for (const current of posts) {
  const currentRoute = `/blog/posts/${current.slug}`;
  const hubRoute = `/${current.pillar}`;

  // Post -> Parent Pillar Hub
  recordLink(currentRoute, hubRoute);

  const candidates = posts.filter((p) => p.slug !== current.slug);
  const currentTagSet = new Set(current.effectiveTags);

  const scored = candidates.map((cand) => {
    const shared = cand.effectiveTags.filter((t) => currentTagSet.has(t)).length;
    return { cand, score: shared * 4 };
  });

  const samePillar = scored
    .filter((x) => x.cand.pillar === current.pillar)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((x) => x.cand);

  const crossPillar = scored
    .filter((x) => x.cand.pillar !== current.pillar)
    .sort((a, b) => b.score - a.score)[0]?.cand;

  for (const sp of samePillar) {
    recordLink(currentRoute, `/blog/posts/${sp.slug}`);
  }
  if (crossPillar) {
    recordLink(currentRoute, `/blog/posts/${crossPillar.slug}`);
  }

  // Post -> Contextual Funnel Page
  const hasTravel = current.effectiveTags.includes("travel");
  const funnelTarget = hasTravel
    ? "/digital-nomads"
    : current.pillar === "discipline" || current.pillar === "mindset"
      ? "/discipline-system"
      : "/start-here";
  recordLink(currentRoute, funnelTarget);
}

// Pillar Hubs -> All posts in that pillar + supportive pages
for (const hub of PILLAR_HUBS) {
  const pillarKey = hub.slice(1);
  const hubPosts = posts.filter((p) => p.pillar === pillarKey);
  for (const hp of hubPosts) {
    recordLink(hub, `/blog/posts/${hp.slug}`);
  }
  recordLink(hub, pillarKey === "discipline" || pillarKey === "mindset" ? "/discipline-system" : "/digital-nomads");
  recordLink(hub, "/start-here");
}

// 2. Scan explicit links inside all 23 MDX posts and app/page components
for (const post of posts) {
  const srcRoute = `/blog/posts/${post.slug}`;
  for (const target of extractInternalLinks(post.raw)) {
    recordLink(srcRoute, target);
  }
}

const codeFiles = [
  ...walkFiles(APP_DIR, [".ts", ".tsx"]),
  ...walkFiles(PAGES_DIR, [".ts", ".tsx"]),
];

for (const file of codeFiles) {
  const content = fs.readFileSync(file, "utf8");
  const rel = path.relative(ROOT, file);
  for (const target of extractInternalLinks(content)) {
    recordLink(rel, target);
  }
}

// 3. Evaluate results
const orphanPosts = posts
  .map((p) => `/blog/posts/${p.slug}`)
  .filter((route) => (incomingLinks.get(route)?.size ?? 0) === 0);

const orphanPillars = PILLAR_HUBS.filter(
  (route) => (incomingLinks.get(route)?.size ?? 0) === 0
);

const orphanSupportive = SUPPORTIVE_PAGES.filter(
  (route) => (incomingLinks.get(route)?.size ?? 0) === 0
);

console.log("\n==========================================");
console.log(" NOMADLIFEXP INTERNAL LINK GRAPH VERIFICATION");
console.log("==========================================\n");
console.log(`MDX Posts Checked:       ${posts.length} (expected 23)`);
console.log(`Pillar Hubs Checked:     ${PILLAR_HUBS.length} (expected 4)`);
console.log(`Supportive Pages:        ${SUPPORTIVE_PAGES.length} (expected 3)\n`);

console.log("--- PILLAR HUBS INCOMING LINK COUNTS ---");
for (const route of PILLAR_HUBS) {
  console.log(`  ${route.padEnd(22)} -> ${incomingLinks.get(route)?.size ?? 0} incoming sources`);
}

console.log("\n--- SUPPORTIVE PAGES INCOMING LINK COUNTS ---");
for (const route of SUPPORTIVE_PAGES) {
  console.log(`  ${route.padEnd(22)} -> ${incomingLinks.get(route)?.size ?? 0} incoming sources`);
}

console.log("\n--- MDX POSTS WITH LOWEST INCOMING LINKS ---");
const sortedPosts = [...postRouteSet].sort(
  (a, b) => (incomingLinks.get(a)?.size ?? 0) - (incomingLinks.get(b)?.size ?? 0)
);
for (const route of sortedPosts.slice(0, 5)) {
  console.log(`  ${route.padEnd(56)} -> ${incomingLinks.get(route)?.size ?? 0} incoming sources`);
}

if (orphanPosts.length > 0 || orphanPillars.length > 0 || orphanSupportive.length > 0) {
  console.error("\n[ORPHAN PAGES DETECTED]");
  for (const r of [...orphanPosts, ...orphanPillars, ...orphanSupportive]) {
    console.error(`  ORPHAN: ${r}`);
  }
}

if (brokenLinks.length > 0) {
  console.error("\n[BROKEN INTERNAL LINKS DETECTED]");
  for (const b of brokenLinks) {
    console.error(`  BROKEN: ${b.source} -> ${b.target}`);
  }
}

if (
  orphanPosts.length === 0 &&
  orphanPillars.length === 0 &&
  orphanSupportive.length === 0 &&
  brokenLinks.length === 0
) {
  console.log("\n[PASS] Zero orphan pages and zero broken internal links across all 30 targets.\n");
  process.exit(0);
} else {
  console.error("\n[FAIL] Fix the reported orphans or broken links above.\n");
  process.exit(1);
}

