import type { MetadataRoute } from "next";
import { getAllMDXPosts } from "@/lib/mdx";
import { SITE_URL } from "@/lib/site";

const EXCLUDED_POST_SLUGS = new Set<string>([]);
const ALLOWED_CHANGEFREQS = new Set<MetadataRoute.Sitemap[number]["changeFrequency"]>([
    "always",
    "hourly",
    "daily",
    "weekly",
    "monthly",
    "yearly",
    "never",
]);

function normalizeBaseUrl(rawUrl: string): string {
    const trimmed = (rawUrl || "https://www.nomadlifexp.com").trim().replace(/\/+$/, "");
    return trimmed || "https://www.nomadlifexp.com";
}

function parseValidDate(dateInput: unknown): Date | undefined {
    if (!dateInput) {
        return undefined;
    }

    const parsed = dateInput instanceof Date ? dateInput : new Date(String(dateInput).trim());
    if (Number.isNaN(parsed.getTime())) {
        return undefined;
    }

    return parsed;
}

function safeSlug(value: unknown): string {
    if (typeof value !== "string") {
        return "";
    }

    return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function absoluteUrl(baseUrl: string, routePath: string): string {
    const cleanPath =
        !routePath || routePath === "/"
            ? ""
            : routePath.startsWith("/")
            ? routePath.replace(/\/+$/, "")
            : `/${routePath.replace(/^\/+|\/+$/g, "")}`;

    return `${baseUrl}${cleanPath}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = normalizeBaseUrl(SITE_URL);

    let rawPosts: unknown = [];
    try {
        rawPosts = await getAllMDXPosts();
    } catch (error) {
        console.error(
            "Sitemap: failed to load MDX posts. Returning static routes only.",
            error
        );
    }

    const posts = Array.isArray(rawPosts) ? rawPosts : [];

    const dynamicNodes: MetadataRoute.Sitemap = posts
        .map((post): MetadataRoute.Sitemap[number] | null => {
            if (!post || typeof post !== "object") {
                return null;
            }

            const postRecord = post as Record<string, unknown>;
            const slug = safeSlug(postRecord.slug);

            if (!slug || EXCLUDED_POST_SLUGS.has(slug)) {
                return null;
            }

            const lastModified =
                parseValidDate(postRecord.updatedAt) ??
                parseValidDate(postRecord.date);

            const freq: MetadataRoute.Sitemap[number]["changeFrequency"] = ALLOWED_CHANGEFREQS.has("monthly")
                ? "monthly"
                : "weekly";

            return {
                url: absoluteUrl(baseUrl, `/blog/posts/${slug}`),
                ...(lastModified ? { lastModified } : {}),
                changeFrequency: freq,
                priority: 0.7,
            };
        })
        .filter((node): node is MetadataRoute.Sitemap[number] => node !== null);

    const latestContentDate = dynamicNodes.reduce<Date | undefined>((latest, node) => {
        const candidate = parseValidDate(node.lastModified);
        if (!candidate) return latest;
        return !latest || candidate.getTime() > latest.getTime() ? candidate : latest;
    }, undefined);

    const staticRoutes: Array<{
        path: string;
        priority: number;
        changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
        useLatestContentDate?: boolean;
    }> = [
        { path: "/", priority: 1.0, changeFrequency: "weekly", useLatestContentDate: true },
        { path: "/about", priority: 0.8, changeFrequency: "monthly" },
        { path: "/start-here", priority: 0.9, changeFrequency: "weekly" },
        { path: "/knowledge-index", priority: 0.9, changeFrequency: "weekly", useLatestContentDate: true },
        { path: "/digital-nomads", priority: 0.9, changeFrequency: "weekly", useLatestContentDate: true },
        { path: "/discipline-system", priority: 0.9, changeFrequency: "weekly" },
        { path: "/recalibration", priority: 0.9, changeFrequency: "weekly" },
        { path: "/videos/yoga-mind-body-awareness", priority: 0.8, changeFrequency: "monthly" },
        { path: "/blog", priority: 0.9, changeFrequency: "weekly", useLatestContentDate: true },
        { path: "/discipline", priority: 0.8, changeFrequency: "weekly", useLatestContentDate: true },
        { path: "/fitness", priority: 0.8, changeFrequency: "weekly", useLatestContentDate: true },
        { path: "/yoga", priority: 0.8, changeFrequency: "weekly", useLatestContentDate: true },
        { path: "/mindset", priority: 0.8, changeFrequency: "weekly", useLatestContentDate: true },
        { path: "/connect", priority: 0.7, changeFrequency: "monthly" },
    ];

    const staticNodes: MetadataRoute.Sitemap = staticRoutes.map(
        ({ path, priority, changeFrequency, useLatestContentDate }) => ({
            url: absoluteUrl(baseUrl, path),
            ...(useLatestContentDate && latestContentDate ? { lastModified: latestContentDate } : {}),
            priority,
            changeFrequency,
        })
    );

    const seen = new Set<string>();
    return [...staticNodes, ...dynamicNodes].filter((entry) => {
        if (!entry.url || seen.has(entry.url)) {
            return false;
        }
        seen.add(entry.url);
        return true;
    });
}