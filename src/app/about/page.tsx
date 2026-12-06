import React from "react";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/SEO/BreadcrumbJsonLd";
import Image from "next/image";
import type { Metadata } from "next";
import { officialProfiles } from "@/data/officialProfiles";

export const metadata: Metadata = {
    title: "About NomadLifeXP | Human Evolution Framework",
    description:
        "Discover NomadLifeXP, a human evolution framework built around discipline, fitness, yoga, and mindset. Explore seven principles for building stronger habits and continuous personal growth.",
    alternates: {
        canonical: "https://www.nomadlifexp.com/about",
    },
    openGraph: {
        title: "About NomadLifeXP | Human Evolution Framework",
        description:
            "7 Principles. 4 Systems. 1 Philosophy. Build discipline, strengthen your body, sharpen your mind, and evolve every day.",
        url: "https://www.nomadlifexp.com/about",
        type: "website",
        images: [
            {
                url: "https://www.nomadlifexp.com/images/about/about-hero.png",
                width: 1920,
                height: 1080,
                alt: "NomadLifeXP — The Human Evolution Framework",
            },
            {
                url: "https://www.nomadlifexp.com/images/about/subrata-roy-founder-nomadlifexp.webp",
                alt: "Subrata Roy, Founder and Creator of NomadLifeXP",
            },
        ],
    },
};

const fourSystems = [
    {
        code: "SYSTEM 01 / FOUNDATION",
        title: "DISCIPLINE",
        description: "Develop consistency, self-control, structured habits, and personal responsibility.",
        outcome: "Become someone who follows through.",
        href: "/discipline",
        cta: "Explore Discipline ->",
    },
    {
        code: "SYSTEM 02 / PHYSICAL",
        title: "FITNESS",
        description: "Build strength, endurance, mobility, energy, and physical capability.",
        outcome: "Build a stronger body and stronger life.",
        href: "/fitness",
        cta: "Explore Fitness ->",
    },
    {
        code: "SYSTEM 03 / AWARENESS",
        title: "YOGA",
        description: "Develop breath awareness, balance, flexibility, mobility, and recovery.",
        outcome: "Develop greater body and mind awareness.",
        href: "/yoga",
        cta: "Explore Yoga ->",
    },
    {
        code: "SYSTEM 04 / COGNITIVE",
        title: "MINDSET",
        description: "Strengthen focus, mental clarity, emotional resilience, and decision-making.",
        outcome: "Think clearly. Act intentionally.",
        href: "/mindset",
        cta: "Explore Mindset ->",
    },
];

const nomadCodes = [
    {
        num: "01",
        title: "SYSTEMS OVER MOTIVATION",
        tag: "DISCIPLINE",
        lead: "Build systems that work even when motivation doesn't.",
        body: "Motivation is temporary. Discipline is developed. Create structured routines and repeatable habits that support progress regardless of your emotions, circumstances, or external encouragement.",
        code: "Never depend on motivation to do what your system requires.",
    },
    {
        num: "02",
        title: "ACTION OVER INTENTION",
        tag: "EXECUTION",
        lead: "Your actions define you. Your intentions don't.",
        body: "Knowledge, ambition, and plans have value only when translated into action. Stop waiting for perfect conditions. Execute your commitments and turn intention into measurable progress.",
        code: "Do what you say you will do.",
    },
    {
        num: "03",
        title: "CONSISTENCY OVER INTENSITY",
        tag: "PROGRESSION",
        lead: "Repeatable progress beats occasional extremes.",
        body: "Real transformation is built through small, deliberate actions repeated over time. Develop strength progressively, maintain your habits, respect recovery, and focus on sustainable improvement.",
        code: "Show up. Put in the work. Repeat.",
    },
    {
        num: "04",
        title: "WHOLE HUMAN DEVELOPMENT",
        tag: "INTEGRATION",
        lead: "Train the body. Strengthen the mind. Develop awareness.",
        body: "Human evolution is not one-dimensional. Physical strength, mental resilience, disciplined behavior, breath awareness, and mobility work together. Develop every dimension rather than becoming strong in one area while neglecting the others.",
        code: "Build a stronger, more capable whole human.",
    },
    {
        num: "05",
        title: "AWARENESS BEFORE REACTION",
        tag: "AWARENESS",
        lead: "Understand your patterns. Take control of your responses.",
        body: "Recognize your habits, thoughts, triggers, distractions, and limitations. Develop the ability to pause, observe, and choose your response instead of operating on autopilot.",
        code: "Respond with intention, not impulse.",
    },
    {
        num: "06",
        title: "BALANCE OVER EXTREMES",
        tag: "SUSTAINABILITY",
        lead: "Build strength without sacrificing sustainability.",
        body: "Progress requires effort, but lasting growth also requires recovery, adaptability, and balance. Respect your physical limits, protect your mental well-being, and build routines that support long-term development.",
        code: "Progress without destroying the foundation.",
    },
    {
        num: "07",
        title: "EVOLUTION WITHOUT END",
        tag: "CONTINUOUS GROWTH",
        lead: "Never stop learning, adapting, and becoming.",
        body: "Growth is not a destination or a temporary achievement. Every milestone creates another opportunity to develop. Challenge your limitations, remain open to learning, and continuously build a stronger version of yourself.",
        code: "Never become comfortable with standing still.",
    },
];

const evolutionStages = [
    {
        stage: "STAGE 01",
        title: "Awareness",
        desc: "Recognize where you are. Understand your habits, patterns, strengths, and limitations.",
    },
    {
        stage: "STAGE 02",
        title: "Discipline",
        desc: "Create structure, develop consistency, and take responsibility for your daily actions.",
    },
    {
        stage: "STAGE 03",
        title: "Strength",
        desc: "Develop your physical capabilities, mental resilience, and ability to overcome challenges.",
    },
    {
        stage: "STAGE 04",
        title: "Evolution",
        desc: "Live with greater control, purpose, awareness, and adaptability. Continue learning and growing.",
    },
];

export default function AboutPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": "https://www.nomadlifexp.com/about/#webpage",
                url: "https://www.nomadlifexp.com/about",
                name: "About NomadLifeXP | Human Evolution Framework",
                description:
                    "Discover NomadLifeXP, a human evolution framework built around discipline, fitness, yoga, and mindset.",
                isPartOf: {
                    "@id": "https://www.nomadlifexp.com/#website",
                },
                about: {
                    "@id": "https://www.nomadlifexp.com/#organization",
                },
            },
            {
                "@type": "Organization",
                "@id": "https://www.nomadlifexp.com/#organization",
                name: "NomadLifeXP",
                url: "https://www.nomadlifexp.com",
                founder: {
                    "@id": "https://www.nomadlifexp.com/about/#subrata-roy",
                },
                sameAs: officialProfiles.map((profile) => profile.url),
            },
            {
                "@type": "Person",
                "@id": "https://www.nomadlifexp.com/about/#subrata-roy",
                name: "Subrata Roy",
                jobTitle: "Founder & Creator",
                worksFor: {
                    "@id": "https://www.nomadlifexp.com/#organization",
                },
                image: "https://www.nomadlifexp.com/images/about/subrata-roy-founder-nomadlifexp.webp",
                sameAs: officialProfiles.map((profile) => profile.url),
            },
        ],
    };

    return (
        <main className="relative min-h-screen bg-black text-white antialiased font-sans selection:bg-cyan-500 selection:text-black overflow-hidden">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <BreadcrumbJsonLd
                items={[
                    { name: "Home", url: "/" },
                    { name: "About", url: "/about" },
                ]}
            />

            {/* Ambient Background Layers */}
            <div
                className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none"
                aria-hidden="true"
            />
            <div
                className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none"
                aria-hidden="true"
            />
            <div
                className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"
                aria-hidden="true"
            />

            <div className="max-w-7xl mx-auto px-6 pt-36 pb-32 relative z-10">
                {/* Navigation & Breadcrumb */}
                <div className="mb-12 flex flex-col gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.3em] text-white hover:text-cyan-400 transition-colors duration-200 group"
                    >
                        <span className="transition-transform duration-200 group-hover:-translate-x-1">&larr;</span>
                        <span>NOMADLIFEXP</span>
                    </Link>

                    <nav aria-label="Breadcrumb">
                        <ol className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em]">
                            <li>
                                <Link
                                    href="/"
                                    className="text-white hover:text-cyan-400 transition-colors duration-200"
                                >
                                    Home
                                </Link>
                            </li>
                            <li aria-hidden="true" className="text-neutral-500">
                                /
                            </li>
                            <li className="text-cyan-400" aria-current="page">
                                About
                            </li>
                        </ol>
                    </nav>
                </div>

                {/* 01. HERO — THE HUMAN EVOLUTION FRAMEWORK */}
                <header className="mb-16 max-w-7xl space-y-5">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" aria-hidden="true" />
                        <p className="text-xs uppercase tracking-[0.4em] font-mono text-cyan-400">
                            NOMADLIFEXP / ABOUT
                        </p>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
                        <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent">
                            About NomadLifeXP: Become Stronger. Evolve Every Day.
                        </span>
                    </h1>

                    <p className="text-base md:text-lg font-normal leading-relaxed max-w-3xl text-neutral-300 font-mono">
                        Build discipline. Strengthen your body. Sharpen your mind. Develop the systems that make lasting personal growth possible.
                    </p>

                    <p className="text-xs md:text-sm font-normal leading-relaxed max-w-3xl text-neutral-400 font-mono">
                        NomadLifeXP is a human evolution framework built around four interconnected systems: Discipline, Fitness, Yoga, and Mindset. Four evolution systems. Seven non-negotiable principles. One continuous journey.
                    </p>

                    <div className="pt-2">
                        <div className="p-4 bg-neutral-900 border border-neutral-800 font-mono text-xs text-amber-400 uppercase tracking-widest inline-block">
                            Motivation fades. <strong className="text-white">Systems endure.</strong>
                        </div>
                    </div>

                    <div className="pt-4 flex flex-wrap items-center gap-4">
                        <a
                            href="#four-systems"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 text-black font-mono font-bold text-xs uppercase tracking-widest hover:bg-cyan-400 transition-colors duration-200"
                        >
                            Explore The Four Systems &darr;
                        </a>
                        <Link
                            href="/start-here"
                            className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-700 bg-neutral-950 text-white font-mono font-bold text-xs uppercase tracking-widest hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-200"
                        >
                            Start Here &rarr;
                        </Link>
                    </div>

                    <div className="text-xs font-mono text-neutral-400 pt-2 flex flex-wrap gap-3 uppercase tracking-widest">
                        <span>7 Principles</span>
                        <span>&bull;</span>
                        <span>4 Systems</span>
                        <span>&bull;</span>
                        <span>1 Philosophy</span>
                    </div>

                    {/* Full Widescreen 16:9 Hero Image */}
                    <div className="pt-6 w-full">
                        <div className="relative group w-full">
                            <div
                                className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 via-indigo-500/20 to-amber-500/30 blur opacity-40 group-hover:opacity-70 transition duration-700"
                                aria-hidden="true"
                            />
                            <div className="relative aspect-video w-full overflow-hidden border border-neutral-800 bg-neutral-950">
                                <Image
                                    src="/images/about/about-hero.png"
                                    alt="NomadLifeXP — The Human Evolution Framework"
                                    fill
                                    priority
                                    sizes="(max-width: 1280px) 100vw, 1280px"
                                    className="object-cover object-center"
                                />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none"
                                    aria-hidden="true"
                                />
                                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.3em] text-neutral-300">
                                    <span className="text-cyan-400">{"// HUMAN EVOLUTION FRAMEWORK"}</span>
                                    <span className="hidden sm:inline text-amber-400">MOTIVATION FADES. SYSTEMS ENDURE.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* 02. THE FOUNDER — THE STORY BEHIND THE SYSTEM */}
                <section
                    className="mb-16 border border-neutral-800 bg-neutral-950/60 p-6 md:p-12 font-mono space-y-8"
                    aria-labelledby="founder-origin-heading"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-8 border-b border-neutral-800">
                        <div className="lg:col-span-4 relative group mx-auto w-full max-w-sm lg:max-w-none">
                            <div
                                className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-none blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"
                                aria-hidden="true"
                            />
                            <div className="relative aspect-[4/5] w-full overflow-hidden border border-neutral-700 bg-black">
                                <Image
                                    src="/images/about/subrata-roy-founder-nomadlifexp.webp"
                                    alt="Subrata Roy, Founder and Creator of NomadLifeXP"
                                    fill
                                    priority
                                    className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
                                    sizes="(max-width: 1024px) 100vw, 33vw"
                                />
                                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
                                    <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase block">
                                        System Architect // NomadLifeXP
                                    </span>
                                    <span className="text-sm font-bold tracking-tight text-white uppercase font-mono">
                                        Subrata Roy
                                    </span>
                                    <span className="text-[11px] text-neutral-400 uppercase tracking-widest block font-mono">
                                        Founder &amp; Creator
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-8 space-y-4 text-xs md:text-sm text-neutral-300 leading-relaxed">
                            <div className="border-l-2 border-cyan-500 pl-4 py-1">
                                <h2
                                    id="founder-origin-heading"
                                    className="text-xs uppercase tracking-[0.3em] font-bold text-cyan-400 mb-1"
                                >
                                    02. The Founder — The Story Behind The System
                                </h2>
                                <p className="text-white font-bold text-base md:text-lg">
                                    Subrata Roy — Founder &amp; Creator
                                </p>
                            </div>
                            <p className="text-neutral-400">
                                The vision behind NomadLifeXP and its human evolution philosophy.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6 text-xs md:text-sm text-neutral-300 leading-relaxed font-light">
                        <p className="text-white font-normal">
                            Before NomadLifeXP existed, I was searching for the same answers many people search for:
                        </p>

                        <div className="pl-4 border-l border-neutral-700 space-y-1 text-neutral-200">
                            <p>- How do I become more consistent?</p>
                            <p>- How do I build discipline?</p>
                            <p>- How do I create lasting change?</p>
                        </div>

                        <p>
                            I had goals and ambition. I wanted to improve. But I discovered that wanting transformation and creating transformation were two very different things.
                        </p>

                        <p>
                            I experienced the cycle of starting strong, feeling motivated, building momentum, and eventually struggling to maintain consistency when life became difficult.
                        </p>

                        <div className="pl-4 border-l border-neutral-700 space-y-1 text-neutral-200">
                            <p>- I would set goals.</p>
                            <p>- I would create plans.</p>
                            <p>- I would commit to change.</p>
                        </div>

                        <p className="text-white font-semibold pt-2">
                            But without the right system, progress was temporary.
                        </p>

                        <div className="p-4 bg-black border border-neutral-800 space-y-1 text-amber-400">
                            <p>Eventually, I realized something important:</p>
                            <p className="text-white font-bold">
                                The problem was never a lack of desire. The problem was relying on motivation as the foundation for growth.
                            </p>
                        </div>

                        <p>
                            That realization became the foundation of NomadLifeXP. I created this platform to bring together the principles of discipline, physical training, yoga, and mindset development into one structured human evolution framework.
                        </p>

                        <div className="border-t border-neutral-800 pt-6">
                            <div className="p-4 bg-neutral-900 border border-neutral-700 text-white font-bold uppercase tracking-wider space-y-2">
                                <p className="text-cyan-400 text-[11px]">{"// MISSION DIRECTIVE"}</p>
                                <p className="text-amber-400">
                                    My mission is to help people become stronger versions of themselves through intentional action, consistent practice, and continuous growth.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 03. WHY NOMADLIFEXP EXISTS */}
                <section
                    className="flex flex-col gap-8 mb-16 bg-black border border-neutral-800 p-6 md:p-8 rounded-none relative font-mono"
                    aria-labelledby="why-exists-heading"
                >
                    <div className="flex justify-between items-center border-b border-neutral-800 pb-4">
                        <span className="text-[10px] tracking-widest text-amber-400 uppercase font-semibold">
                            03. Why NomadLifeXP Exists
                        </span>
                        <div className="flex gap-1.5 items-center" aria-hidden="true">
                            <span className="w-1.5 h-1.5 bg-neutral-600" />
                            <span className="w-1.5 h-1.5 bg-neutral-600" />
                            <span className="w-1.5 h-1.5 bg-amber-400 animate-pulse" />
                        </div>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 text-sm font-light leading-relaxed text-neutral-300">
                        <div className="space-y-4 border border-neutral-800 bg-neutral-950/50 p-5">
                            <h2
                                id="why-exists-heading"
                                className="text-xs font-bold uppercase tracking-wider text-cyan-400"
                            >
                                Take Back Control of Attention &amp; Direction
                            </h2>
                            <p className="text-xs text-neutral-300 leading-relaxed">
                                Modern life constantly competes for your attention. Endless notifications. Instant gratification. Distractions. Inactivity. Unstructured routines.
                            </p>
                            <p className="text-xs text-neutral-300 leading-relaxed">
                                People can become disconnected from their bodies, their goals, and their potential. NomadLifeXP exists to encourage a more intentional way of living.
                            </p>
                        </div>

                        <div className="space-y-4 border border-neutral-800 bg-neutral-950/50 p-5 flex flex-col justify-between">
                            <div className="space-y-3">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                                    Our Mission
                                </h3>
                                <ul className="text-xs text-neutral-300 space-y-2">
                                    <li className="flex items-center gap-2">&#10003; Rebuild discipline and personal responsibility.</li>
                                    <li className="flex items-center gap-2">&#10003; Strengthen the body through consistent physical training.</li>
                                    <li className="flex items-center gap-2">&#10003; Improve mental clarity and emotional resilience.</li>
                                    <li className="flex items-center gap-2">&#10003; Develop awareness and intentional decision-making.</li>
                                    <li className="flex items-center gap-2">&#10003; Create sustainable habits that support lifelong development.</li>
                                </ul>
                            </div>
                            <div className="pt-4 border-t border-neutral-800 mt-2">
                                <p className="text-[11px] text-amber-400 uppercase tracking-wider font-bold">
                                    This is not a temporary transformation challenge. It is a lifelong evolution.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 04. THE FOUR EVOLUTION SYSTEMS */}
                <section id="four-systems" className="space-y-8 mb-16" aria-labelledby="four-systems-heading">
                    <div className="w-full border-b border-neutral-800 pb-4 space-y-1">
                        <h2
                            id="four-systems-heading"
                            className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 font-bold"
                        >
                            04. The Four Evolution Systems
                        </h2>
                        <p className="text-xs font-mono text-neutral-400">
                            Four interconnected foundations for developing a stronger, more capable human.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {fourSystems.map((sys) => (
                            <div
                                key={sys.title}
                                className="border border-neutral-800 bg-neutral-950/40 p-6 flex flex-col justify-between space-y-4 font-mono"
                            >
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-neutral-400">
                                        <span className="text-cyan-400">{sys.code}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white uppercase tracking-tight">
                                        {sys.title}
                                    </h3>
                                    <p className="text-xs text-neutral-300 leading-relaxed">
                                        {sys.description}
                                    </p>
                                    <div className="text-xs text-neutral-400 pt-2">
                                        <strong className="text-white block uppercase mb-1">Evolution Outcome:</strong>
                                        <span>{sys.outcome}</span>
                                    </div>
                                </div>
                                <div className="pt-4 border-t border-neutral-800">
                                    <Link
                                        href={sys.href}
                                        className="text-[11px] text-cyan-400 uppercase tracking-widest font-bold hover:text-white transition-colors duration-200 inline-flex items-center gap-1"
                                    >
                                        {sys.cta}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center pt-2">
                        <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                            Explore the four systems and start developing your foundation.
                        </p>
                    </div>
                </section>

                {/* 05. THE NOMADLIFEXP CODE */}
                <section
                    className="mb-16 border border-neutral-800 bg-neutral-950/50 p-6 md:p-10 font-mono space-y-8"
                    aria-labelledby="nomad-code-heading"
                >
                    <div className="border-b border-neutral-800 pb-6 space-y-3">
                        <span className="text-[10px] uppercase tracking-[0.35em] text-amber-400 font-bold block">
                            05. The NomadLifeXP Code // The Core Philosophy / The Non-Negotiables
                        </span>
                        <h2
                            id="nomad-code-heading"
                            className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white"
                        >
                            7 Principles. One Philosophy. Continuous Evolution.
                        </h2>
                        <p className="text-xs md:text-sm text-neutral-300 leading-relaxed max-w-3xl">
                            The NomadLifeXP Code defines the principles behind everything we build, practice, and pursue. These are not temporary motivational statements. They are standards for approaching discipline, physical development, mental strength, awareness, and everyday life.
                        </p>
                        <p className="text-xs text-cyan-400 uppercase tracking-widest font-bold">
                            Seven principles. One commitment: never stop evolving.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {nomadCodes.map((item) => (
                            <article
                                key={item.num}
                                className="border border-neutral-800 bg-black p-6 flex flex-col justify-between space-y-4"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-widest">
                                        <span className="text-cyan-400">
                                            {item.num} &mdash; {item.title}
                                        </span>
                                        <span className="text-amber-400">{item.tag}</span>
                                    </div>
                                    <h3 className="text-sm font-bold text-white leading-snug">
                                        {item.lead}
                                    </h3>
                                    <p className="text-xs text-neutral-300 leading-relaxed">
                                        {item.body}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-neutral-800 space-y-1">
                                    <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block">
                                        THE CODE
                                    </span>
                                    <p className="text-xs text-amber-400 font-bold">
                                        {item.code}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="border-t border-neutral-800 pt-6 text-center space-y-2">
                        <p className="text-xs md:text-sm font-black uppercase tracking-widest text-white">
                            THE CODE IS NOT SOMETHING YOU READ. IT IS SOMETHING YOU LIVE.
                        </p>
                        <p className="text-xs text-neutral-400">
                            Seven principles. One philosophy. A lifetime of evolution.
                        </p>
                        <p className="text-xs text-amber-400 uppercase tracking-widest font-bold pt-1">
                            Motivation fades. Systems endure.
                        </p>
                    </div>
                </section>

                {/* 06. THE EVOLUTION PATH */}
                <section
                    className="mb-16 border border-neutral-800 bg-neutral-950/40 p-6 md:p-8 font-mono"
                    aria-labelledby="evolution-path-heading"
                >
                    <div className="border-b border-neutral-800 pb-4 mb-6 space-y-1">
                        <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold block">
                            06. The Evolution Path
                        </span>
                        <h2
                            id="evolution-path-heading"
                            className="text-lg md:text-xl font-black uppercase tracking-tight text-white"
                        >
                            From Awareness To Evolution.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs">
                        {evolutionStages.map((s) => (
                            <div key={s.stage} className="border border-neutral-800 bg-black p-4 space-y-2">
                                <span className="text-neutral-500 font-bold">{s.stage}</span>
                                <h3 className="text-white font-bold uppercase">{s.title}</h3>
                                <p className="text-neutral-400 text-[11px] leading-relaxed">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 07. THE NOMADLIFEXP PROMISE */}
                <section
                    className="mb-16 border border-neutral-800 bg-neutral-950/30 p-8 text-center space-y-4 font-mono"
                    aria-labelledby="promise-heading"
                >
                    <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold block">
                        07. The NomadLifeXP Promise
                    </span>
                    <h2 id="promise-heading" className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                        Your Next Version Is Built Daily.
                    </h2>
                    <p className="text-xs md:text-sm text-neutral-300 max-w-2xl mx-auto leading-relaxed">
                        We believe every person has the potential to develop into a stronger, more capable version of themselves. Not through perfection. Not through shortcuts. Not through temporary motivation. But through disciplined action, consistent practice, awareness, balance, and continuous learning.
                    </p>
                    <p className="text-xs text-neutral-400 max-w-2xl mx-auto leading-relaxed">
                        Our mission is to promote a philosophy of growth that extends beyond physical fitness into the way people think, act, and live.
                    </p>
                </section>

                {/* 08. A MESSAGE FROM THE FOUNDER */}
                <section
                    className="mb-16 border-l-2 border-amber-400 bg-neutral-950/40 p-6 md:p-8 pl-6 font-mono space-y-4"
                    aria-labelledby="founder-message-heading"
                >
                    <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold block">
                        08. A Message From The Founder // A Personal Note From Subrata Roy
                    </span>
                    <h2 id="founder-message-heading" className="text-xl font-bold uppercase tracking-tight text-white">
                        Growth Is Not A Destination. It Is A Continuous Process.
                    </h2>
                    <div className="space-y-3 text-xs text-neutral-300 leading-relaxed max-w-3xl">
                        <p>
                            NomadLifeXP is more than a platform. It represents a philosophy I believe in: growth is not a destination. It is a continuous process of learning, practicing, adapting, and becoming.
                        </p>
                        <p>
                            I created this framework to bring together the principles that support meaningful human development. My goal is to encourage people to take ownership of their habits, build stronger foundations, and move beyond their current limitations.
                        </p>
                        <p>
                            You don&apos;t need to transform overnight. You need to start building something that lasts. The journey does not end when you reach a goal. That is where the next stage begins.
                        </p>
                    </div>
                    <p className="text-xs text-white font-bold pt-2">
                        &mdash; Subrata Roy, Founder &amp; Creator, NomadLifeXP
                    </p>
                </section>

                {/* 09. START YOUR EVOLUTION */}
                <section
                    className="border border-neutral-800 bg-neutral-950 p-8 md:p-12 text-center space-y-6 font-mono"
                    aria-labelledby="start-evolution-heading"
                >
                    <span className="text-xs uppercase tracking-[0.3em] text-amber-400 font-bold block">
                        09. Start Your Evolution // Explore Your Next Step
                    </span>
                    <h2
                        id="start-evolution-heading"
                        className="text-xl md:text-2xl font-black uppercase text-white tracking-tight"
                    >
                        Stop Waiting For Change. Start Building It.
                    </h2>
                    <p className="text-xs md:text-sm text-neutral-300 max-w-2xl mx-auto leading-relaxed">
                        Your journey towards a stronger you begins with one decision, one disciplined action, and one commitment to keep moving forward.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left pt-2">
                        <Link
                            href="/discipline"
                            className="border border-neutral-800 bg-black p-4 hover:border-cyan-400 transition-colors duration-200 space-y-1"
                        >
                            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block">
                                Discover The Four Evolution Systems &rarr;
                            </span>
                            <span className="text-xs text-neutral-300 block">
                                Find the foundation you want to develop.
                            </span>
                        </Link>

                        <Link
                            href="/blog"
                            className="border border-neutral-800 bg-black p-4 hover:border-cyan-400 transition-colors duration-200 space-y-1"
                        >
                            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block">
                                Explore The Knowledge Hub &rarr;
                            </span>
                            <span className="text-xs text-neutral-300 block">
                                Learn practical approaches to discipline, fitness, yoga, and mindset.
                            </span>
                        </Link>

                        <Link
                            href="/start-here"
                            className="border border-neutral-800 bg-black p-4 hover:border-cyan-400 transition-colors duration-200 space-y-1"
                        >
                            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block">
                                Build Your Personal Operating System &rarr;
                            </span>
                            <span className="text-xs text-neutral-300 block">
                                Turn the philosophy into daily routines and consistent action.
                            </span>
                        </Link>
                    </div>

                    <div className="pt-4">
                        <Link
                            href="/start-here"
                            className="inline-flex items-center gap-2 px-8 py-3.5 bg-cyan-500 text-black font-mono font-bold text-xs uppercase tracking-widest hover:bg-cyan-400 transition-colors duration-200"
                        >
                            Start Your Evolution &rarr;
                        </Link>
                    </div>
                </section>

                {/* Connect & Official Links */}
                <section
                    className="mt-8 mb-16 border border-neutral-800 bg-neutral-950/60 p-6 md:p-8 text-center font-mono space-y-4"
                    aria-labelledby="contact-heading"
                >
                    <p
                        id="contact-heading"
                        className="text-[10px] uppercase tracking-[0.3em] text-cyan-400 font-bold"
                    >
                        Connect With NomadLifeXP
                    </p>
                    <p className="text-xs text-neutral-400">
                        Questions, feedback, collaborations, or simply want to connect?{" "}
                        <a
                            href="mailto:roy@nomadlifexp.com"
                            className="text-cyan-400 hover:text-white underline transition-colors"
                        >
                            roy@nomadlifexp.com
                        </a>
                    </p>
                    <div>
                        <Link
                            href="/connect"
                            className="text-sm md:text-base text-white font-bold tracking-wider hover:text-cyan-400 transition-colors duration-200"
                        >
                            Connect with me &rarr;
                        </Link>
                    </div>

                    {Array.isArray(officialProfiles) && officialProfiles.length > 0 && (
                        <div className="pt-4 border-t border-neutral-800 flex flex-wrap justify-center gap-4 text-xs">
                            {officialProfiles.map((profile, idx) => (
                                <a
                                    key={`${profile.name}-${idx}`}
                                    href={profile.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-neutral-300 hover:text-cyan-400 underline underline-offset-4 transition-colors"
                                >
                                    {profile.name}
                                </a>
                            ))}
                        </div>
                    )}
                </section>

                {/* Footer Brand Verdict */}
                <section className="mt-24 border-t border-neutral-800 pt-16 text-center space-y-3 font-mono">
                    <p className="text-xs uppercase tracking-[0.25em] font-black text-amber-400">
                        NOMADLIFEXP // Built for people who choose growth over comfort.
                    </p>
                    <p className="text-neutral-400 text-[10px] uppercase tracking-[0.4em] font-semibold">
                        7 Principles &bull; 4 Systems &bull; 1 Philosophy &bull; Evolve in Motion
                    </p>
                </section>
            </div>
        </main>
    );
}