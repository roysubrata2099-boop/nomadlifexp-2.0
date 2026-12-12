import Link from "next/link";
import { officialProfiles } from "../data/officialProfiles";

export default function Footer() {
    const coreHubs = [
        { name: "Home", href: "/" },
        { name: "Start Here", href: "/start-here" },
        { name: "Discipline System", href: "/discipline-system" },
        { name: "Knowledge Index", href: "/knowledge-index" },
        { name: "Recalibration", href: "/recalibration" },
        { name: "Digital Nomads", href: "/digital-nomads" },
        { name: "Blog", href: "/blog" },
        { name: "About", href: "/about" },
        { name: "Connect", href: "/connect" },
    ];

    const pillars = [
        { name: "Discipline", href: "/blog/category/discipline" },
        { name: "Fitness", href: "/blog/category/fitness" },
        { name: "Yoga", href: "/yoga" },
        { name: "Mindset", href: "/blog/category/mindset" },
    ];

    return (
        <footer className="border-t border-neutral-800 bg-black text-neutral-200 antialiased">
            <div className="mx-auto max-w-6xl px-6 py-16 text-center">

                {/* Core Website Hubs */}
                <div className="space-y-4">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                        Explore NomadLifeXP
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-mono">
                        {coreHubs.map((hub) => (
                            <Link
                                key={hub.href}
                                href={hub.href}
                                className="text-neutral-300 transition-colors hover:text-cyan-400 hover:underline underline-offset-4"
                            >
                                {hub.name}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="mx-auto my-8 max-w-md border-t border-neutral-800" />

                {/* 4 Core Pillars (Clickable Links) */}
                <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                        4 Core Pillars
                    </p>
                    <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-mono font-semibold uppercase tracking-[0.15em] text-neutral-300">
                        {pillars.map((pillar, index) => (
                            <span key={pillar.href} className="inline-flex items-center gap-x-3">
                                <Link
                                    href={pillar.href}
                                    className="text-neutral-200 transition-colors hover:text-cyan-400 hover:underline underline-offset-4"
                                >
                                    {pillar.name}
                                </Link>
                                {index < pillars.length - 1 && (
                                    <span className="text-neutral-600" aria-hidden="true">&bull;</span>
                                )}
                            </span>
                        ))}
                    </p>
                </div>

                <div className="mx-auto my-8 max-w-md border-t border-neutral-800" />

                {/* All 11 Official External Channels from officialProfiles.ts */}
                <div className="space-y-4">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                        Official Ecosystem &amp; Profiles
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-mono">
                        {officialProfiles.map((profile) => (
                            <a
                                key={profile.name}
                                href={profile.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-300 transition-colors hover:text-cyan-400 hover:underline underline-offset-4"
                            >
                                {profile.name}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Contact & Copyright */}
                <div className="mt-10 space-y-3">
                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-mono">
                        <a
                            href="mailto:roy@nomadlifexp.com"
                            className="text-cyan-400 transition-colors hover:text-cyan-300 hover:underline underline-offset-4"
                        >
                            roy@nomadlifexp.com
                        </a>
                        <span className="text-neutral-600" aria-hidden="true">|</span>
                        <Link
                            href="/connect"
                            className="text-neutral-300 transition-colors hover:text-cyan-400 hover:underline underline-offset-4"
                        >
                            Get in touch &rarr;
                        </Link>
                    </div>

                    <div className="border-t border-neutral-800 pt-6">
                        <p className="text-base font-mono font-bold tracking-wide text-white">
                            &copy; 2026 NomadLifeXP. All rights reserved.
                        </p>
                    </div>
                </div>

            </div>
        </footer>
    );
}
