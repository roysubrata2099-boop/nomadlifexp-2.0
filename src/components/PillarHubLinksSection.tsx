import Link from "next/link";
import type { PillarHubData } from "@/lib/pillarHubData";

interface PillarHubLinksSectionProps {
  data: PillarHubData;
}

export default function PillarHubLinksSection({ data }: PillarHubLinksSectionProps) {
  const { pillarTitle, pillarPosts, crossPillarPosts, primaryCTA, secondaryCTA } = data;

  return (
    <section
      aria-label={`${pillarTitle} hub guides and cross-pillar links`}
      className="mx-auto max-w-6xl px-6 py-14 space-y-12 border-t border-white/15"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
          {pillarTitle} Library ({pillarPosts.length} Guides)
        </p>
        <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
          Core {pillarTitle} Articles &amp; Deep Dives
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillarPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/posts/${post.slug}`}
              className="group rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/50 hover:bg-white/10"
            >
              <span className="text-xs font-medium uppercase tracking-wide text-cyan-300/80">
                {pillarTitle} Guide
              </span>
              <h3 className="mt-2 text-base font-semibold text-white group-hover:text-cyan-300">
                {post.anchorPhrase || post.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>

      {crossPillarPosts.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Connected Pillars
          </p>
          <h3 className="mt-1 text-xl font-bold text-white">
            Pair {pillarTitle} With Adjacent Pillars
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {crossPillarPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/posts/${post.slug}`}
                className="group rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-amber-400/50 hover:bg-white/10"
              >
                <span className="text-xs font-medium uppercase tracking-wide text-amber-300/80">
                  Cross-Pillar Link
                </span>
                <h4 className="mt-2 text-base font-semibold text-white group-hover:text-amber-300">
                  {post.anchorPhrase || post.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Dedicated Hub &amp; System
          </p>
          <h3 className="text-xl font-bold text-white">{primaryCTA.title}</h3>
          <p className="text-sm text-[#EDF6FF]/80 max-w-2xl">{primaryCTA.description}</p>
          <div className="pt-1">
            <Link
              href={secondaryCTA.href}
              className="text-xs font-medium text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
            >
              {secondaryCTA.label} &rarr;
            </Link>
          </div>
        </div>

        <Link
          href={primaryCTA.href}
          className="shrink-0 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 text-center"
        >
          {primaryCTA.label} &rarr;
        </Link>
      </div>
    </section>
  );
}
