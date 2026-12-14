export type Pillar = 'discipline' | 'fitness' | 'yoga' | 'mindset';
export type FunnelRoute = 'discipline-system' | 'digital-nomads' | 'start-here';

export interface PostMeta {
  slug: string;
  title: string;
  pillar?: string;
  category?: string;
  tags?: string[];
  intent?: 'foundational' | 'tactical' | 'nomad-specific';
  funnelTarget?: FunnelRoute;
  anchorPhrase?: string;
}

export interface LinkRecommendations {
  parentPillar: { label: string; href: string };
  samePillarPosts: PostMeta[];
  crossPillarPost: PostMeta | null;
  funnelCTA: { title: string; description: string; href: string };
}

const VALID_PILLARS: Pillar[] = ['discipline', 'fitness', 'yoga', 'mindset'];

const FUNNEL_MAP: Record<FunnelRoute, { title: string; description: string; href: string }> = {
  'discipline-system': {
    title: 'Master the Core Routine: The Discipline System',
    description: 'Turn daily motivation into an automatic operating system that survives travel and chaos.',
    href: '/discipline-system',
  },
  'digital-nomads': {
    title: 'Training & Focus on the Road: Digital Nomad Hub',
    description: 'Zero-gear workouts, jet-lag resets, and portable routines built for location independence.',
    href: '/digital-nomads',
  },
  'start-here': {
    title: 'New to NomadLifeXP? Start Here',
    description: 'Follow the 4-pillar roadmap to build physical energy and mental clarity anywhere.',
    href: '/start-here',
  },
};

function normalizePillar(post: PostMeta): Pillar {
  const raw = (post.pillar ?? post.category ?? 'discipline')
    .replace(/^["']|["']$/g, '')
    .trim()
    .toLowerCase();
  return VALID_PILLARS.includes(raw as Pillar) ? (raw as Pillar) : 'discipline';
}

function inferTags(post: PostMeta): string[] {
  if (post.tags && post.tags.length > 0) {
    return post.tags.map((t) => t.toLowerCase().trim());
  }
  const haystack = `${post.slug} ${post.title}`.toLowerCase();
  const inferred = new Set<string>();

  if (/nomad|travel|kedarnath|anywhere|while traveling/.test(haystack)) inferred.add('travel');
  if (/habit|routine|consistency|showing up|outlast|discipline/.test(haystack)) inferred.add('habits');
  if (/focus|attention|overthinking|clarity|overload|procrastinate/.test(haystack)) inferred.add('focus');
  if (/workout|fitness|climbing|swimming|strength|exercise/.test(haystack)) inferred.add('training');
  if (/yoga|headstand|forearm|forward bending|stress/.test(haystack)) inferred.add('mobility-calm');
  if (/guide|comprehensive|how to|steps|start/.test(haystack)) inferred.add('guide');

  return Array.from(inferred);
}

function inferIntent(post: PostMeta, tags: string[]): 'foundational' | 'tactical' | 'nomad-specific' {
  if (post.intent) return post.intent;
  if (tags.includes('travel')) return 'nomad-specific';
  if (/guide|comprehensive|how to|why you|are you stuck/.test(`${post.slug} ${post.title}`.toLowerCase())) {
    return 'foundational';
  }
  return 'tactical';
}

export function getIntelligentLinks(current: PostMeta, allPosts: PostMeta[]): LinkRecommendations {
  const currentPillar = normalizePillar(current);
  const currentTags = new Set(inferTags(current));
  const currentIntent = inferIntent(current, Array.from(currentTags));

  const candidates = allPosts.filter((p) => p.slug !== current.slug);

  const scored = candidates.map((post) => {
    const postPillar = normalizePillar(post);
    const postTags = inferTags(post);
    const postIntent = inferIntent(post, postTags);

    const sharedTags = postTags.filter((t) => currentTags.has(t)).length;
    const intentBonus = postIntent === currentIntent ? 1 : 0;
    const titleWords = new Set(
      current.title
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter((w) => w.length > 4)
    );
    const titleOverlap = post.title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter((w) => titleWords.has(w)).length;

    return {
      post,
      postPillar,
      score: sharedTags * 4 + titleOverlap * 2 + intentBonus,
    };
  });

  const samePillarPosts = scored
    .filter((item) => item.postPillar === currentPillar)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((item) => item.post);

  const crossPillarPost =
    scored
      .filter((item) => item.postPillar !== currentPillar)
      .sort((a, b) => b.score - a.score)[0]?.post ?? null;

  const resolvedFunnel: FunnelRoute =
    current.funnelTarget ??
    (currentTags.has('travel') || currentIntent === 'nomad-specific'
      ? 'digital-nomads'
      : currentPillar === 'discipline' || currentPillar === 'mindset'
        ? 'discipline-system'
        : 'start-here');

  const pillarTitle = currentPillar.charAt(0).toUpperCase() + currentPillar.slice(1);

  return {
    parentPillar: {
      label: `${pillarTitle} Command Center`,
      href: `/${currentPillar}`,
    },
    samePillarPosts,
    crossPillarPost,
    funnelCTA: FUNNEL_MAP[resolvedFunnel],
  };
}
