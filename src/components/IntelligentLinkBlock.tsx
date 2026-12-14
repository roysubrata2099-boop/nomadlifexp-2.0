import Link from "next/link";
import { getIntelligentLinks, type PostMeta } from "@/lib/linkEngine";

interface IntelligentLinkBlockProps {
  currentPost: PostMeta;
  allPosts: PostMeta[];
}

export default function IntelligentLinkBlock({
  currentPost,
  allPosts,
}: IntelligentLinkBlockProps) {
  const { parentPillar, samePillarPosts, crossPillarPost, funnelCTA } =
    getIntelligentLinks(currentPost, allPosts);

  return (
    <section
      aria-label="Intelligent internal navigation"
      className="mt-12 space-y-8 border-t border-white/15 pt-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
            Pillar Command Center
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Continue Your {parentPillar.label.replace(" Command Center", "")} Path
          </h2>
        </div>
        <Link
          href={parentPillar.href}
          className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/20"
        >
          Visit {parentPillar.label} &rarr;
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {samePillarPosts.map((item) => (
          <Link
            key={item.slug}
            href={`/blog/posts/${item.slug}`}
            className="group rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/50 hover:bg-white/10"
          >
            <span className="text-xs font-medium uppercase tracking-wide text-cyan-300/80">
              Same Pillar
            </span>
            <h3 className="mt-2 text-base font-semibold text-white group-hover:text-cyan-300">
              {item.anchorPhrase || item.title}
            </h3>
          </Link>
        ))}

        {crossPillarPost && (
          <Link
            href={`/blog/posts/${crossPillarPost.slug}`}
            className="group rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-amber-400/50 hover:bg-white/10"
          >
            <span className="text-xs font-medium uppercase tracking-wide text-amber-300/80">
              Cross-Pillar Synergy
            </span>
            <h3 className="mt-2 text-base font-semibold text-white group-hover:text-amber-300">
              {crossPillarPost.anchorPhrase || crossPillarPost.title}
            </h3>
          </Link>
        )}
      </div>

      <div className="rounded-xl border border-white/15 bg-white/5 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Recommended Next Step
          </p>
          <h3 className="mt-1 text-lg font-bold text-white">
            {funnelCTA.title}
          </h3>
          <p className="mt-1 text-sm text-[#EDF6FF]/80">
            {funnelCTA.description}
          </p>
        </div>
        <Link
          href={funnelCTA.href}
          className="shrink-0 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Explore &rarr;
        </Link>
      </div>
    </section>
  );
}
