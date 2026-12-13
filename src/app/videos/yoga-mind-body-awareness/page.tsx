import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Yoga Mind-Body Awareness Video | NomadLifeXP",
    description:
        "Explore the connection between yoga, movement, breath, body awareness, mobility, balance, and personal growth with NomadLifeXP.",
    alternates: {
        canonical:
            "https://www.nomadlifexp.com/videos/yoga-mind-body-awareness",
    },
    openGraph: {
        title: "Yoga Mind-Body Awareness Video | NomadLifeXP",
        description:
            "Explore the connection between yoga, movement, breath, body awareness, mobility, balance, and personal growth with NomadLifeXP.",
        url: "https://www.nomadlifexp.com/videos/yoga-mind-body-awareness",
        siteName: "NomadLifeXP",
        type: "website",
        images: [
            {
                url: "/images/yoga-mind-body-awareness.webp",
                width: 1200,
                height: 630,
                alt: "Yoga Mind-Body Awareness - NomadLifeXP",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Yoga Mind-Body Awareness Video | NomadLifeXP",
        description:
            "Explore yoga, mindful movement, breathing, and body awareness with NomadLifeXP.",
        images: ["/images/yoga-mind-body-awareness.webp"],
    },
};

const VIDEO_URL =
    "https://www.nomadlifexp.com/videos/yoga-mind-body-awareness.mp4";

const THUMBNAIL_URL =
    "https://www.nomadlifexp.com/images/yoga-mind-body-awareness.webp";

export default function YogaMindBodyAwarenessVideoPage() {
    const videoStructuredData = {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: "Yoga Mind & Body Awareness",
        description:
            "Explore the connection between yoga, movement, breath, body awareness, mobility, balance, and personal growth with NomadLifeXP.",
        thumbnailUrl: [THUMBNAIL_URL],
        uploadDate: "2026-07-05T00:00:00Z",
        contentUrl: VIDEO_URL,
        creator: {
            "@type": "Organization",
            name: "NomadLifeXP",
            url: "https://www.nomadlifexp.com/",
        },
    };

    return (
        <main className="min-h-screen bg-[#050816] text-white">
            <div className="mx-auto max-w-5xl px-4 py-16 md:py-24">
                <div className="mb-10 text-center">
                    <p className="mb-3 text-xs font-mono uppercase tracking-[0.3em] text-cyan-400">
                        NomadLifeXP Yoga
                    </p>

                    <h1 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
                        Yoga Mind &amp; Body Awareness
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-300 md:text-lg">
                        Explore the connection between movement, breath, body
                        awareness, mobility, balance, and personal growth.
                    </p>
                </div>

                <div className="overflow-hidden border border-white/10 bg-black shadow-2xl">
                    <video
                        className="aspect-video w-full bg-black object-cover"
                        controls
                        playsInline
                        preload="metadata"
                        poster="/images/yoga-mind-body-awareness.webp"
                    >
                        <source
                            src="/videos/yoga-mind-body-awareness.mp4"
                            type="video/mp4"
                        />
                        Your browser does not support the video tag.
                    </video>
                </div>

                <article className="mx-auto mt-12 max-w-3xl space-y-6 text-base leading-relaxed text-slate-300 md:text-lg">
                    <p>
                        Yoga is more than performing individual poses. It is a
                        structured practice for developing clearer awareness of
                        how you move, breathe, balance, recover, and respond to
                        physical tension throughout the day.
                    </p>

                    <p>
                        This NomadLifeXP video explores mindful movement and the
                        direct link between controlled physical practice and
                        body awareness. Whether you train at home or stay active
                        while traveling, slowing down your transitions builds
                        joint stability and mental focus that carry into every
                        other workout.
                    </p>

                    <h2 className="pt-4 text-2xl font-bold tracking-tight text-white">
                        What This Practice Focuses On
                    </h2>

                    <ul className="list-disc space-y-2 pl-6">
                        <li>
                            <strong>Breath-led pacing:</strong> Coordinating
                            steady nasal inhales and exhales with each movement
                            to keep your nervous system calm under effort.
                        </li>
                        <li>
                            <strong>Joint mobility and alignment:</strong>{" "}
                            Moving through controlled ranges of motion across
                            the spine, hips, and shoulders rather than forcing
                            deep stretches.
                        </li>
                        <li>
                            <strong>Balance and proprioception:</strong> Paying
                            attention to weight distribution and core engagement
                            so transitions stay deliberate and stable.
                        </li>
                    </ul>

                    <h2 className="pt-4 text-2xl font-bold tracking-tight text-white">
                        How to Apply It to Your Routine
                    </h2>

                    <p>
                        Use this session as a morning reset, a mobility warm-up
                        before strength training, or a recovery block after long
                        hours at a desk or in transit. Start with ten to fifteen
                        minutes of focused practice, move within a pain-free
                        range, and prioritize smooth breathing over depth in any
                        posture.
                    </p>

                    <p>
                        Consistent low-friction practice compounds over time.
                        When you train awareness alongside strength and
                        endurance, you notice fatigue earlier, recover faster,
                        and maintain discipline even when your schedule or
                        location changes.
                    </p>

                    <div className="border-l-4 border-cyan-400 bg-cyan-950/20 p-6">
                        <p className="font-mono text-sm uppercase tracking-widest text-cyan-300">
                            Movement. Breath. Awareness. Control.
                        </p>
                    </div>
                </article>

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(videoStructuredData),
                    }}
                />
            </div>
        </main>
    );
}

