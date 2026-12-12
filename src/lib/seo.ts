import type { Metadata } from "next";

export const SITE_URL = "https://www.nomadlifexp.com";
export const SITE_NAME = "NomadLifeXP";
export const DEFAULT_OG_IMAGE = "/images/knowledge.jpg";

export interface BuildMetadataInput {
title: string;
twitterTitle?: string;
description: string;
twitterDescription?: string;
path: string;
image?: string;
imageAlt?: string;
type?: "website" | "article";
noIndex?: boolean;
}

function normalizeUrl(pathOrUrl: string): string {
if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
}
const cleanPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
return `${SITE_URL}${cleanPath}`;
}

export function buildMetadata({
title,
twitterTitle,
description,
twitterDescription,
path,
image = DEFAULT_OG_IMAGE,
imageAlt,
type = "website",
noIndex = false,
}: BuildMetadataInput): Metadata {
const canonicalUrl = normalizeUrl(path);
const imageUrl = normalizeUrl(image);
const resolvedAlt = imageAlt ?? `${title} - ${SITE_NAME}`;

return {
    title,
    description,
    alternates: {
        canonical: canonicalUrl,
    },
    openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: SITE_NAME,
        locale: "en_US",
        type,
        images: [
            {
                url: imageUrl,
                width: 1200,
                height: 630,
                alt: resolvedAlt,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: twitterTitle ?? title,
        description: twitterDescription ?? description,
        images: [imageUrl],
    },
    ...(noIndex
        ? {
              robots: {
                  index: false,
                  follow: false,
              },
          }
        : {}),
};
}