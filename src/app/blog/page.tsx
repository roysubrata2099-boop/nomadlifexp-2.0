import "server-only";

import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { getAllMDXPosts } from "@/lib/mdx";
import { KnowledgeLibrary } from "@/components/blog/KnowledgeLibrary";

const SITE_URL = "https://www.nomadlifexp.com";

const BLOG_TITLE = "Human Evolution Insights: Discipline, Fitness & Mindset";
const BLOG_DESCRIPTION =
    "Explore 23 NomadLifeXP guides on discipline, mindset, fitness and yoga. Discover practical strategies for focus, consistent habits and personal evolution.";

export const metadata: Metadata = {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    alternates: {
        canonical: `${SITE_URL}/blog`,
    },
    openGraph: {
        title: BLOG_TITLE,
        description: BLOG_DESCRIPTION,
        url: `${SITE_URL}/blog`,
        type: "website",
        images: [
            {
                url: "/images/Blog.jpg",
                width: 1200,
                height: 630,
                alt: "NomadLifeXP Blog",
            },
        ],
        siteName: "NomadLifeXP",
    },
    twitter: {
        card: "summary_large_image",
        title: BLOG_TITLE,
        description: BLOG_DESCRIPTION,
        images: ["/images/Blog.jpg"],
    },
};

type SafePost = {
    slug: string;
    title: string;
    description: string;
    category: string;
    image: string;
};

function safeText(value: unknown, fallback: string): string {
    if (typeof value !== "string") {
        return fallback;
    }
    const clean = value.replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
    return clean || fallback;
}

function slugify(value: unknown): string {
    if (typeof value !== "string") return "";
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function normalizeTitle(value: string): string {
    return value
        .normalize("NFKC")
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]/gu, "");
}

function safeImage(value: unknown): string {
    if (typeof value !== "string") {
        return "";
    }
    const image = value.trim();
    if (!image.startsWith("/") || image.startsWith("//")) {
        return "";
    }
    return image;
}

function safeCategoryRoute(category: unknown): string {
    const sanitized = slugify(category);
    return sanitized ? `/blog/category/${encodeURIComponent(sanitized)}` : "/blog";
}

function safePostRoute(slug: unknown): string {
    const sanitized = slugify(slug);
    return sanitized ? `/blog/posts/${encodeURIComponent(sanitized)}` : "/blog";
}

function normalizePosts(): SafePost[] {
    try {
        const raw = getAllMDXPosts();

        if (!Array.isArray(raw) || raw.length === 0) {
            return [];
        }

        const seen = new Set<string>();
        const seenTitles = new Set<string>();

        return raw
            .map((post): SafePost | null => {
                if (!post || typeof post !== "object") return null;

                const record = post;

                const title = safeText(record.title, "Untitled Knowledge Node");
                const rawSlug = safeText(record.slug, title);
                const slug = slugify(rawSlug);

                const normalizedTitle = normalizeTitle(title);

                if (
                    !slug ||
                    seen.has(slug) ||
                    !normalizedTitle ||
                    seenTitles.has(normalizedTitle)
                ) {
                    return null;
                }

                seen.add(slug);
                seenTitles.add(normalizedTitle);

                const categoryRaw = safeText(record.category, "general");

                return {
                    slug,
                    title,
                    description: safeText(
                        record.description,
                        "System description unavailable."
                    ),
                    category: slugify(categoryRaw) || "general",
                    image: safeImage(record.image),
                };
            })
            .filter((post): post is SafePost => post !== null)
            .sort((a, b) => (a?.title || "").localeCompare(b?.title || ""));
    } catch (err) {
        console.error("[POST_NORMALIZATION_ERROR]:", err);
        return [];
    }
}

export default function BlogV2Page() {
    let posts: SafePost[] = [];
    try {
        posts = normalizePosts();
    } catch {
        posts = [];
    }

    const findPostByKeywords = (keywords: string[]): SafePost | undefined => {
        if (!Array.isArray(keywords) || keywords.length === 0) return undefined;
        return posts.find((p) => {
            if (!p || typeof p.title !== "string") return false;
            const lowerTitle = p.title.toLowerCase();
            return keywords.every((kw) => typeof kw === "string" && lowerTitle.includes(kw.toLowerCase()));
        });
    };

    const featuredTitles = [
        ["self-discipline guide"],
        ["mental clarity", "overthinking"],
        ["fitness consistency", "workout discipline"],
        ["how to build self-discipline"],
        ["discipline creates freedom"],
    ];

    let featuredPosts: SafePost[] = [];
    try {
        const featuredSeen = new Set<string>();

        featuredPosts = featuredTitles
            .map((keywords) => findPostByKeywords(keywords))
            .filter((p): p is SafePost => {
                if (!p || !p.slug || featuredSeen.has(p.slug)) {
                    return false;
                }

                featuredSeen.add(p.slug);
                return true;
            });
    } catch {
        featuredPosts = [];
    }

    const finalFeaturedPosts =
        Array.isArray(featuredPosts) && featuredPosts.length > 0
            ? featuredPosts
            : Array.isArray(posts) ? posts.slice(0, 4) : [];

    const getTopicCount = (categorySlug: string): number => {
        return posts.filter(
            (post) => post.category === categorySlug
        ).length;
    };

    const topics = [
        {
            name: "Discipline",
            slug: "discipline",
            description: "Build consistency, self-control and the ability to act with intention.",
            count: getTopicCount("discipline"),
        },
        {
            name: "Mindset",
            slug: "mindset",
            description: "Develop attention, mental clarity, resilience and conscious decision-making.",
            count: getTopicCount("mindset"),
        },
        {
            name: "Fitness",
            slug: "fitness",
            description: "Build physical capability, strength, movement and sustainable exercise habits.",
            count: getTopicCount("fitness"),
        },
        {
            name: "Yoga",
            slug: "yoga",
            description: "Develop mobility, balance, breath awareness and mindful recovery.",
            count: getTopicCount("yoga"),
        },
    ];

    return (
        <div className="relative min-h-screen bg-black text-white overflow-hidden antialiased">
            <div
                className="absolute inset-x-0 top-0 z-0 h-screen min-h-screen w-full bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/images/Blog.jpg')" }}
                aria-hidden="true"
            />
            <div
                className="absolute inset-x-0 top-0 z-[1] h-screen bg-gradient-to-b from-black/65 via-black/60 to-black pointer-events-none"
                aria-hidden="true"
            />
            <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "CollectionPage",
                                "@id": `${SITE_URL}/blog/#collectionpage`,
                                "url": `${SITE_URL}/blog`,
                                "name": BLOG_TITLE,
                                "description": BLOG_DESCRIPTION,
                                "isPartOf": { "@id": `${SITE_URL}/#website` },
                                "publisher": {
                                    "@type": "Organization",
                                    "@id": `${SITE_URL}/#organization`,
                                    "name": "NomadLifeXP",
                                    "url": SITE_URL,
                                },
                            },
                            {
                                "@type": "BreadcrumbList",
                                "itemListElement": [
                                    {
                                        "@type": "ListItem",
                                        "position": 1,
                                        "name": "Home",
                                        "item": `${SITE_URL}/`,
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 2,
                                        "name": "Blog",
                                        "item": `${SITE_URL}/blog`,
                                    },
                                ],
                            },
                        ],
                    }),
                }}
            />

            <main className="relative z-10 max-w-7xl mx-auto px-6 py-28">

                <header className="max-w-5xl mb-20 space-y-6">
                    <h1 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tight">
                        Human Evolution Insights
                    </h1>

                    <p className="text-xl md:text-2xl font-bold text-cyan-300 tracking-tight">
                        Build a stronger mind. Develop lasting discipline. Strengthen your body. Live with intention.
                    </p>

                    <p className="max-w-3xl text-neutral-300 text-sm md:text-base leading-relaxed">
                        Explore the NomadLifeXP Human Evolution Framework through four interconnected pillars: Discipline, Mindset, Fitness and Yoga.
                    </p>

                    <p className="max-w-3xl text-neutral-400 text-sm md:text-base leading-relaxed font-light">
                        Discover practical strategies, research-informed insights and real-world experiences that help you develop consistent habits, reclaim your attention and build a more intentional life.
                    </p>

                    <p className="font-mono text-xs uppercase tracking-widest text-neutral-400 pt-2">
                        One integrated approach. Four foundations. A lifelong journey of personal evolution.
                    </p>
                </header>

                <section className="mb-24">
                    <div className="mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white mb-2">
                            Featured Insights
                        </h2>
                        <p className="text-neutral-400 font-mono text-xs tracking-wider uppercase">
                            Start with the foundational articles that introduce the core principles of the NomadLifeXP Human Evolution Framework.
                        </p>
                    </div>

                    {!finalFeaturedPosts || finalFeaturedPosts.length === 0 ? (
                        <div className="p-12 border border-neutral-900 bg-neutral-950/40 rounded-2xl text-center">
                            <p className="text-neutral-500 font-mono text-sm">
                                No featured insights available at the moment.
                            </p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-8">
                            {finalFeaturedPosts.map((post) => {
                                if (!post || !post.slug) return null;
                                return (
                                    <article
                                        key={`featured-${post.slug}`}
                                        className="group flex flex-col justify-between border border-neutral-800 bg-neutral-950/50 rounded-2xl overflow-hidden hover:border-cyan-500/40 transition-all duration-300"
                                    >
                                        <div>
                                            {post.image ? (
                                                <div className="relative w-full aspect-[16/9] bg-neutral-900 overflow-hidden flex items-center justify-center">
                                                    <Image
                                                        src={post.image}
                                                        alt={post.title || "Featured Insight"}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 50vw"
                                                        className="object-contain"
                                                    />
                                                </div>
                                            ) : null}

                                            <div className="p-8 pb-4">
                                                <div className="mb-4">
                                                    <Link
                                                        href={safeCategoryRoute(post.category)}
                                                        className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-wider font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800/40 hover:bg-cyan-900 transition-colors"
                                                    >
                                                        {post.category || "General"}
                                                    </Link>
                                                </div>

                                                <h3 className="text-xl font-bold uppercase tracking-tight group-hover:text-cyan-300 transition-colors">
                                                    {post.title}
                                                </h3>

                                                <p className="mt-3 text-sm text-neutral-400 leading-relaxed font-light">
                                                    {post.description}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="p-8 pt-4 mt-auto border-t border-neutral-900/60">
                                            <Link
                                                href={safePostRoute(post.slug)}
                                                className="inline-flex items-center gap-2 text-xs font-mono uppercase text-cyan-400 hover:text-cyan-300 font-bold transition-colors"
                                            >
                                                READ ARTICLE <span>&rarr;</span>
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>

                <section className="mb-24">
                    <div className="mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white mb-2">
                            Explore By Topic
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {topics.map((topic) => {
                            if (!topic || !topic.slug) return null;
                            return (
                                <Link
                                    key={topic.slug}
                                    href={`/blog/category/${topic.slug}`}
                                    className="group flex flex-col justify-between border border-neutral-800 bg-neutral-950/40 p-8 rounded-2xl hover:border-cyan-500/40 hover:bg-neutral-900/40 transition-all duration-300"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-lg font-bold uppercase tracking-tight group-hover:text-cyan-300 transition-colors">
                                                {topic.name}
                                            </h3>
                                            <span className="font-mono text-xs text-neutral-500 bg-neutral-900 px-2.5 py-1 rounded-md border border-neutral-800">
                                                {topic.count}
                                            </span>
                                        </div>
                                        <p className="text-sm text-neutral-400 font-light leading-relaxed">
                                            {topic.description}
                                        </p>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-neutral-900 font-mono text-xs text-cyan-400 flex items-center gap-2">
                                        EXPLORE TOPIC <span>&rarr;</span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    <Link
                        href="/digital-nomads"
                        className="mt-6 group flex flex-col md:flex-row md:items-center justify-between gap-6 border border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 via-neutral-950/60 to-neutral-950/40 p-8 rounded-2xl hover:border-cyan-400/60 transition-all duration-300"
                    >
                        <div className="max-w-2xl space-y-2">
                            <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                                THE DIGITAL NOMAD FIELD GUIDE
                            </span>
                            <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                                Human evolution without geographical boundaries.
                            </h3>
                            <p className="text-sm text-neutral-300 font-light leading-relaxed">
                                Explore practical systems for maintaining discipline, fitness, mental clarity and physical wellbeing while living and working across changing destinations.
                            </p>
                            <p className="text-sm text-neutral-400 font-light leading-relaxed">
                                Build routines that travel with you. Stay consistent when your environment changes. Develop a lifestyle that supports both freedom and personal growth.
                            </p>
                        </div>
                        <div className="font-mono text-xs uppercase tracking-widest text-cyan-400 group-hover:text-white flex items-center gap-2 shrink-0">
                            EXPLORE THE DIGITAL NOMAD HUB <span>&rarr;</span>
                        </div>
                    </Link>
                </section>

                <section className="mb-24">
                    <div className="mb-12 rounded-2xl bg-white text-slate-900 p-6 md:p-10 shadow-xl overflow-hidden">
                        <div className="mb-8 max-w-3xl space-y-3">
                            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-slate-900">
                                Explore the NomadLifeXP Knowledge Library
                            </h2>
                            <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                                Explore {posts.length} practical resources across Discipline, Mindset, Fitness and Yoga.
                            </p>
                            <p className="text-slate-600 text-sm font-normal leading-relaxed">
                                Each article contributes to a broader understanding of human development, from strengthening attention and building consistent habits to improving physical capability and cultivating mindful movement.
                            </p>
                            <p className="font-mono text-xs uppercase tracking-wider text-cyan-700 font-semibold">
                                Choose a topic, explore the ideas and put them into practice.
                            </p>
                        </div>

                        <KnowledgeLibrary />
                    </div>

                    {!posts || posts.length === 0 ? (
                        <div className="p-12 border border-neutral-900 bg-neutral-950/40 rounded-2xl text-center">
                            <p className="text-neutral-500 font-mono text-sm">
                                No active knowledge nodes found in database.
                            </p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-8">
                            {posts.map((post) => {
                                if (!post || !post.slug) return null;
                                return (
                                    <article
                                        key={post.slug}
                                        className="group flex flex-col justify-between border border-neutral-800 bg-neutral-950/50 rounded-2xl overflow-hidden hover:border-cyan-500/40 transition-all duration-300"
                                    >
                                        <div>
                                            {post.image ? (
                                                <div className="relative w-full aspect-[16/9] bg-neutral-900 overflow-hidden flex items-center justify-center">
                                                    <Image
                                                        src={post.image}
                                                        alt={post.title || "Insight Article"}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 50vw"
                                                        className="object-contain"
                                                    />
                                                </div>
                                            ) : null}

                                            <div className="p-8 pb-4">
                                                <div className="mb-4">
                                                    <Link
                                                        href={safeCategoryRoute(post.category)}
                                                        className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-wider font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800/40 hover:bg-cyan-900 transition-colors"
                                                    >
                                                        {post.category || "General"}
                                                    </Link>
                                                </div>

                                                <h3 className="text-xl font-bold uppercase tracking-tight group-hover:text-cyan-300 transition-colors">
                                                    {post.title}
                                                </h3>

                                                <p className="mt-3 text-sm text-neutral-400 leading-relaxed font-light">
                                                    {post.description}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="p-8 pt-4 mt-auto border-t border-neutral-900/60">
                                            <Link
                                                href={safePostRoute(post.slug)}
                                                className="inline-flex items-center gap-2 text-xs font-mono uppercase text-cyan-400 hover:text-cyan-300 font-bold transition-colors"
                                            >
                                                READ ARTICLE <span>&rarr;</span>
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>

                <section className="border border-cyan-500/30 bg-gradient-to-b from-cyan-950/20 to-neutral-950/60 p-10 md:p-14 rounded-3xl text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d410_1px,transparent_1px),linear-gradient(to_bottom,#06b6d410_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
                    <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
                            Your Evolution Starts With a System
                        </h2>
                        <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
                            Personal transformation is not built through isolated habits. It develops through the connection between discipline, mindset, physical fitness and mindful movement.
                        </p>
                        <p className="text-neutral-400 text-sm font-light leading-relaxed mb-6">
                            Discover the NomadLifeXP Personal Operating System and learn how these four foundations work together to support a more intentional and consistent life.
                        </p>
                        <div className="pt-2">
                            <Link
                                href="/discipline-system"
                                className="inline-flex items-center gap-3 bg-cyan-400 hover:bg-cyan-300 text-black font-mono text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/20"
                            >
                                Start Your Evolution <span>&rarr;</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}



