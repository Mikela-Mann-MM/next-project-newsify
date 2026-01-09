"use client";

import { NewsCard, type Article } from "./NewsCard";

type Props = {
  title: string;
  articles: Article[];
};

export function CategorySection({ title, articles }: Props) {
  return (
    <section>
      <h2>{title}</h2>

      <div>
        {articles.map((article) => (
          <NewsCard
            key={article.title}
            article={article}
          />
        ))}
      </div>
    </section>
  );
}
