import "server-only";

import { getAllMDXPosts } from "@/lib/mdx";
import { getIntelligentLinks, type Pillar, type PostMeta } from "@/lib/linkEngine";

export interface PillarHubData {
  pillar: Pillar;
  pillarTitle: string;
  pillarPosts: PostMeta[];
  crossPillarPosts: PostMeta[];
  primaryCTA: {
    title: string;
    description: string;
    href: string;
    label: string;
  };
  secondaryCTA: {
    label: string;
    href: string;
  };
}

function cleanText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function cleanSlug(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function resolvePillar(post: PostMeta): Pillar {
  const raw = (post.pillar || post.category || "")
    .replace(/^["']|["']$/g, "")
    .trim()
    .toLowerCase();

  if (raw === "discipline" || raw === "fitness" || raw === "yoga" || raw === "mindset") {
    return raw;
  }

  const hay = `${post.slug} ${post.title}`.toLowerCase();
  if (/yoga|headstand|forearm|forward bending/.test(hay)) return "yoga";
  if (/fitness|workout|climbing|swimming/.test(hay)) return "fitness";
  if (/mindset|focus|attention|overthinking|clarity|stuck|overload|dharma/.test(hay)) return "mindset";
  return "discipline";
}

export function getPillarHubData(targetPillar: Pillar): PillarHubData {
  const rawPosts = getAllMDXPosts();

  const allPosts: PostMeta[] = rawPosts
    .map((item) => {
      const record = item as unknown as Record<string, unknown>;
      const slug = cleanSlug(item.slug);
      return {
        slug,
        title: cleanText(item.title) || slug,
        pillar: cleanText(record.pillar),
        category: cleanText(item.category),
        tags: Array.isArray(item.tags)
          ? item.tags.filter((t): t is string => typeof t === "string")
          : undefined,
      };
    })
    .filter((p) => Boolean(p.slug));

  const pillarPosts = allPosts.filter((p) => resolvePillar(p) === targetPillar);
  const anchorPost: PostMeta = pillarPosts[0] ?? {
    slug: `${targetPillar}-hub`,
    title: `${targetPillar.charAt(0).toUpperCase() + targetPillar.slice(1)} Guide`,
    pillar: targetPillar,
  };

  const links = getIntelligentLinks(anchorPost, allPosts);

  // Collect up to 2 cross-pillar posts from distinct other pillars
  const crossPillarPosts: PostMeta[] = [];
  const seenPillars = new Set<Pillar>([targetPillar]);

  for (const candidate of allPosts) {
    const p = resolvePillar(candidate);
    if (!seenPillars.has(p)) {
      seenPillars.add(p);
      crossPillarPosts.push(candidate);
    }
    if (crossPillarPosts.length === 2) break;
  }

  if (crossPillarPosts.length < 2 && links.crossPillarPost) {
    const exists = crossPillarPosts.some((x) => x.slug === links.crossPillarPost?.slug);
    if (!exists) crossPillarPosts.push(links.crossPillarPost);
  }

  const usesDisciplineSystem = targetPillar === "discipline" || targetPillar === "mindset";
  const pillarTitle = targetPillar.charAt(0).toUpperCase() + targetPillar.slice(1);

  return {
    pillar: targetPillar,
    pillarTitle,
    pillarPosts,
    crossPillarPosts,
    primaryCTA: usesDisciplineSystem
      ? {
          title: "Build a Repeatable Operating System: The Discipline System",
          description:
            "Turn daily intention into a structured routine that holds up under travel, busy schedules, and mental friction.",
          href: "/discipline-system",
          label: "Explore Discipline System",
        }
      : {
          title: "Train & Stay Grounded on the Move: Digital Nomad Hub",
          description:
            "Practical movement, recovery, and portable routines built for location-independent living.",
          href: "/digital-nomads",
          label: "Explore Digital Nomad Hub",
        },
    secondaryCTA: {
      label: "New here? Start with the 4-Pillar Roadmap",
      href: "/start-here",
    },
  };
}
