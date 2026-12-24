"use client";

import React, { useMemo, useState } from "react";
import "./KnowledgeLibrary.css";
import catalog from "../../data/blog/catalog.json";
import libraryData from "../../data/blog/library.json";

export interface BlogArticle {
  slug: string;
  title: string;
  pillar: "discipline" | "mindset" | "fitness" | "yoga" | string;
  role: string;
  readingTimeMinutes: number;
  level: "Beginner" | "Intermediate" | "Advanced" | string;
  path?: string;
  description?: string;
}

export const KnowledgeLibrary: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [includeFeaturedInLibrary, setIncludeFeaturedInLibrary] =
    useState<boolean>(false);

  const featured = libraryData.featured as BlogArticle[];
  const libraryOnly = libraryData.library as BlogArticle[];

  const baseLibrary = useMemo(() => {
    const source = [...featured, ...libraryOnly];
    const seen = new Set<string>();
    return source.filter((item) => {
      if (!item || !item.slug || seen.has(item.slug)) return false;
      seen.add(item.slug);
      return true;
    });
  }, [featured, libraryOnly]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return baseLibrary.filter((item) => {
      const matchesPillar =
        selectedPillar === "all" ||
        item.pillar.toLowerCase() === selectedPillar.toLowerCase();      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.pillar.toLowerCase().includes(q);
      const matchesLevel =
        selectedLevel === "all" ||
        item.level.toLowerCase() === selectedLevel.toLowerCase();
      return matchesPillar && matchesQuery && matchesLevel;
    });
  }, [baseLibrary, selectedPillar, searchQuery, selectedLevel]);

  return (
    <div className="nlxp-blog-experience">
      {/* 02 · Featured */}
      <section aria-labelledby="featured-insights-heading">
        <h2 id="featured-insights-heading">Start With These Essential Guides</h2>
        <div className="nlxp-featured-grid">
          {featured.map((article) => (
            <article key={article.slug} className="nlxp-card nlxp-card--featured">
              <span className="nlxp-badge">{article.pillar}</span>
              <span className="nlxp-meta">{article.readingTimeMinutes} min read</span>
              <span className="nlxp-level">{article.level}</span>
              <h3>{article.title}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* 03 & 04 · Categories + Main Library */}
      <section aria-labelledby="knowledge-library-heading">
        <h2 id="knowledge-library-heading">Explore All Articles</h2>

        <div className="nlxp-controls">
          <div role="group" aria-label="Filter by pillar">
            <button
              type="button"
              onClick={() => setSelectedPillar("all")}
              aria-pressed={selectedPillar === "all"}
            >
              All ({baseLibrary.length})
            </button>
            {catalog.pillars.map((pillar) => {
              const count = baseLibrary.filter(
                (a) => a.pillar.toLowerCase() === pillar.id.toLowerCase()
              ).length;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillar(pillar.id)}
                  aria-pressed={selectedPillar === pillar.id}
                >
                  {pillar.name} ({count})
                </button>
              );
            })}
          </div>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            aria-label="Filter by reading level"
          >
            <option value="all">All levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title or topic..."
            aria-label="Search articles by title or topic"
          />

          <label>
            <input
              type="checkbox"
              checked={includeFeaturedInLibrary}
              onChange={(e) => setIncludeFeaturedInLibrary(e.target.checked)}
            />
            Show featured articles in library list
          </label>
        </div>

        <div className="nlxp-library-grid">
          {filteredArticles.map((article) => (
            <article key={article.slug} className="nlxp-card">
              <span className="nlxp-badge">{article.pillar}</span>
              <span className="nlxp-meta">{article.readingTimeMinutes} min read</span>
              <span className="nlxp-level">{article.level}</span>
              <h3>{article.title}</h3>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
};

export default KnowledgeLibrary;





