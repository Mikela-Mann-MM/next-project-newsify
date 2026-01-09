import SwipeableNewsCard, { Article } from "./SwipeableNewsCard";
import styles from "./newsCard.module.scss";

type Props = { title: string; articles: Article[] };

export default function CategorySection({ title, articles }: Props) {
  return (
    <section className={styles.category}>
      <div className={styles.categoryHeader}>
        <span className={styles.logo}>🟢</span>
        <span className={styles.categoryTitle}>{title}</span>
      </div>
      <div className={styles.articles}>
        {articles.map((article, i) => (
          <SwipeableNewsCard key={i} article={article} />
        ))}
      </div>
    </section>
  );
}