import "server-only";

import Link from "next/link";

import { getAllMDXPosts } from "@/lib/mdx";
import { getRecommendedArticleSlugs } from "@/lib/ontology/articleRecommendations";

type Props = {
    currentSlug: string;
    relatedSlugs?: string[];
};

type SafePost = {
    slug: string;
    title: string;
    description: string;
    category: string;
};

function safeSlug(value: unknown): string {
    if (typeof value !== "string") {
        return "";
    }

    return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
}

function safeText(value: unknown): string {
    return typeof value === "string"
        ? value.trim()
        : "";
}

export default function MDXRelatedArticles({
    currentSlug,
    relatedSlugs = [],
}: Props) {
    const cleanCurrentSlug = safeSlug(currentSlug);

    if (!cleanCurrentSlug) {
        return null;
    }

    let posts: SafePost[] = [];

    try {
        const allPosts = getAllMDXPosts();

        if (!Array.isArray(allPosts)) {
            return null;
        }

        posts = allPosts
            .map((post) => ({
                slug: safeSlug(post.slug),

                title:
                    safeText(post.title) ||
                    "Untitled Article",

                description:
                    safeText(post.description),

                category:
                    safeSlug(post.category),
            }))
            .filter(
                (post) =>
                    Boolean(post.slug)
            );
    } catch {
        return null;
    }

    if (posts.length === 0) {
        return null;
    }

    const postMap = new Map(
        posts.map((post) => [
            post.slug,
            post,
        ])
    );

    /*
     * Preserve explicit editorial relationships first.
     */
    const editorialSlugs =
        relatedSlugs
            .map(safeSlug)
            .filter(Boolean);

    /*
     * Use the ontology recommendation engine
     * as the semantic recommendation layer.
     */
    const recommendedSlugs =
        getRecommendedArticleSlugs(
            cleanCurrentSlug,
            {
                limit: 10,
            },
        );

    /*
     * Priority:
     *
     * 1. Explicit editorial relationships
     * 2. Ontology recommendations
     */
    const combinedSlugs = [
        ...editorialSlugs,
        ...recommendedSlugs,
    ];

    const uniqueSlugs =
        combinedSlugs.filter(
            (slug, index, array) =>
                array.indexOf(slug) === index
        );

    const relatedPosts =
        uniqueSlugs
            .map((slug) =>
                postMap.get(slug)
            )
            .filter(
                (post): post is SafePost =>
                    Boolean(post)
            )
            .filter(
                (post) =>
                    post.slug !==
                    cleanCurrentSlug
            )
            .slice(0, 5);

    if (relatedPosts.length === 0) {
        return null;
    }

    const pillarLinks = [
        { name: "Discipline", href: "/blog/category/discipline" },
        { name: "Fitness", href: "/blog/category/fitness" },
        { name: "Yoga", href: "/yoga" },
        { name: "Mindset", href: "/blog/category/mindset" },
    ];

    const hubLinks = [
        { name: "Start Here", href: "/start-here" },
        { name: "Discipline System", href: "/discipline-system" },
        { name: "Knowledge Index", href: "/knowledge-index" },
        { name: "Recalibration", href: "/recalibration" },
    ];

    return (
        <section
            className="mt-12 border-t pt-8"
            aria-label="Related Articles"
        >
            <h2 className="text-2xl font-bold mb-6">
                Related Articles
            </h2>

            <div className="grid gap-4">
                {relatedPosts.map(
                    (post) => (
                        <Link
                            key={post.slug}
                            href={`/blog/posts/${post.slug}`}
                            aria-label={`Read ${post.title}`}
                            className="
                                block
                                rounded-lg
                                border
                                p-4
                                transition
                                hover:bg-gray-50
                                dark:hover:bg-gray-900
                            "
                        >
                            <h3 className="font-semibold">
                                {post.title}
                            </h3>

                            {post.description && (
                                <p
                                    className="
                                        mt-2
                                        text-sm
                                        text-gray-600
                                        dark:text-gray-400
                                    "
                                >
                                    {
                                        post.description
                                    }
                                </p>
                            )}
                        </Link>
                    )
                )}
            </div>

            <div className="mt-8 rounded-lg border p-4 text-sm space-y-2">
                <p>
                    <strong>4 Pillars:</strong>{" "}
                    {pillarLinks.map((pillar, idx) => (
                        <span key={pillar.href}>
                            <Link href={pillar.href} className="underline underline-offset-4 hover:opacity-80">
                                {pillar.name}
                            </Link>
                            {idx < pillarLinks.length - 1 ? " • " : ""}
                        </span>
                    ))}
                </p>
                <p>
                    <strong>Core Hubs:</strong>{" "}
                    {hubLinks.map((hub, idx) => (
                        <span key={hub.href}>
                            <Link href={hub.href} className="underline underline-offset-4 hover:opacity-80">
                                {hub.name}
                            </Link>
                            {idx < hubLinks.length - 1 ? " • " : ""}
                        </span>
                    ))}
                </p>
            </div>
        </section>
    );
}
