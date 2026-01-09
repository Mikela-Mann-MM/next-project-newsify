"use client";

import { useEffect, useState } from "react";
import { getTopStories, getMostPopular } from "@/utilities/new-york-times-api";
import CategorySection from "@/components/NewsCard/CategorySection";
import { Article, SectionData } from "@/components/NewsCard/SwipeableNewsCard";

export default function HomePage() {
  const [sections, setSections] = useState<SectionData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const sectionNames = ["health", "technology", "travel"];
      try {
        const results = await Promise.all(sectionNames.map(getTopStories));
        const validResults = results.filter(Boolean) as SectionData[];

        try {
          const popularArticles = await getMostPopular();
          if (popularArticles?.length) {
            validResults.push({ section: "MOST POPULAR", articles: popularArticles });
          }
        } catch {
          validResults.push({
            section: "MOST POPULAR",
            articles: [],
            error: true,
            message: "Could not fetch popular articles",
          });
        }

        setSections(validResults);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <p>Loading news…</p>;

  return (
    <>
      {sections.map((section) =>
        section.error ? (
          <div key={section.section} className="error-message">
            {section.message || "Something went wrong"}
          </div>
        ) : (
          <CategorySection
            key={section.section}
            title={section.section}
            articles={section.articles}
          />
        )
      )}
    </>
  );
}
