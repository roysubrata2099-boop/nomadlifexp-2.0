"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import postsData from "@/data/posts.json";

export type LibraryPostItem = {
    slug: string;
    title: string;
    description?: string;
    category: string;
    readTime?: string | number;
    level?: string;
    date?: string;
};

type KnowledgeLibraryProps = {
    initialPosts?: LibraryPostItem[];
};

function normalizeCategory(cat: unknown): string {
    if (typeof cat !== "string") return "general";
    return cat.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-") || "general";
}

function formatReadTime(readTime: unknown): string {
    if (typeof readTime === "number" && Number.isFinite(readTime) && readTime > 0) {
        return `${readTime} min read`;
    }
    if (typeof readTime === "string" && readTime.trim()) {
        return readTime.trim().includes("min") ? readTime.trim() : `${readTime.trim()} min read`;
    }
    return "7 min read";
}

export function KnowledgeLibrary({ initialPosts }: KnowledgeLibraryProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const allArticles = useMemo<LibraryPostItem[]>(() => {
        const source =
            Array.isArray(initialPosts) && initialPosts.length > 0
                ? initialPosts
                : Array.isArray(postsData)
                ? (postsData as LibraryPostItem[])
                : [];

        const seen = new Set<string>();
        return source
            .filter((item) => item && typeof item.slug === "string" && typeof item.title === "string")
            .map((item) => ({
                slug: item.slug.trim(),
                title: item.title.trim(),
                description: typeof item.description === "string" ? item.description.trim() : "",
                category: normalizeCategory(item.category),
                readTime: formatReadTime(item.readTime),
                level: typeof item.level === "string" && item.level.trim() ? item.level.trim() : "All levels",
                date: typeof item.date === "string" ? item.date.trim() : "",
            }))
            .filter((item) => {
                if (!item.slug || seen.has(item.slug)) return false;
                seen.add(item.slug);
                return true;
            });
    }, [initialPosts]);

    const counts = useMemo(() => {
        const byCat: Record<string, number> = {
            discipline: 0,
            mindset: 0,
            fitness: 0,
            yoga: 0,
        };
        for (const post of allArticles) {
            byCat[post.category] = (byCat[post.category] ?? 0) + 1;
        }
        return {
            all: allArticles.length,
            discipline: byCat.discipline ?? 0,
            mindset: byCat.mindset ?? 0,
            fitness: byCat.fitness ?? 0,
            yoga: byCat.yoga ?? 0,
        };
    }, [allArticles]);

    const filteredArticles = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return allArticles.filter((article) => {
            const matchesCategory =
                selectedCategory === "all" || article.category === selectedCategory;
            const matchesQuery =
                !q ||
                article.title.toLowerCase().includes(q) ||
                article.category.toLowerCase().includes(q) ||
                (article.description && article.description.toLowerCase().includes(q));
            return matchesCategory && matchesQuery;
        });
    }, [allArticles, selectedCategory, searchQuery]);

    const filters = [
        { key: "all", label: `All (${counts.all})` },
        { key: "discipline", label: `Discipline (${counts.discipline})` },
        { key: "mindset", label: `Mindset (${counts.mindset})` },
        { key: "fitness", label: `Fitness (${counts.fitness})` },
        { key: "yoga", label: `Yoga (${counts.yoga})` },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by pillar">
                    {filters.map((f) => {
                        const active = selectedCategory === f.key;
                        return (
                            <button
                                key={f.key}
                                type="button"
                                onClick={() => setSelectedCategory(f.key)}
                                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs uppercase tracking-wider border transition-colors ${
                                    active
                                        ? "bg-cyan-400 text-black border-cyan-400 font-bold"
                                        : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-cyan-500/40"
                                }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                </div>

                <div className="w-full sm:w-72">
                    <label htmlFor="library-search" className="sr-only">
                        Search articles by title or topic
                    </label>
                    <input
                        id="library-search"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search yoga, mobility, swimming, stairs..."
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-900/90 px-3.5 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-cyan-400 focus:outline-none"
                    />
                </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-neutral-400 border-b border-neutral-800/80 pb-3">
                <span>
                    Showing {filteredArticles.length} of {allArticles.length} published guides
                </span>
                {(selectedCategory !== "all" || searchQuery.trim()) && (
                    <button
                        type="button"
                        onClick={() => {
                            setSelectedCategory("all");
                            setSearchQuery("");
                        }}
                        className="text-cyan-400 hover:text-cyan-300 uppercase"
                    >
                        Reset filters
                    </button>
                )}
            </div>

            {filteredArticles.length === 0 ? (
                <div className="p-8 text-center border border-neutral-800 rounded-xl bg-neutral-900/40">
                    <p className="text-sm text-neutral-400">
                        No guides matched your current filter or search.
                    </p>
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2">
                    {filteredArticles.map((article) => (
                        <Link
                            key={article.slug}
                            href={`/blog/posts/${article.slug}`}
                            className="group flex flex-col justify-between rounded-xl border border-neutral-800/90 bg-neutral-900/50 p-5 hover:border-cyan-500/50 hover:bg-neutral-900 transition-all"
                        >
                            <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                                    <span className="text-cyan-300">{article.category}</span>
                                    <span>{formatReadTime(article.readTime)}</span>
                                </div>
                                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                                    {article.title}
                                </h3>
                                {article.description ? (
                                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                                        {article.description}
                                    </p>
                                ) : null}
                            </div>

                            <div className="mt-4 pt-3 border-t border-neutral-800/70 flex items-center justify-between text-xs font-mono text-cyan-400">
                                <span>READ GUIDE</span>
                                <span>&rarr;</span>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}