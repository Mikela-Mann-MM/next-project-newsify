"use client";
import { useState } from "react";
import styles from "./newsCard.module.scss";

export type Article = { title: string; abstract: string; image: string };
export type SectionData = { section: string; articles: Article[]; error?: boolean; message?: string };

type Props = { article: Article };

export default function SwipeableNewsCard({ article }: Props) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => setSaved(!saved);

  return (
    <div className={styles.articleWrapper}>
      <div className={styles.saveButton} onClick={handleSave}>
        {saved ? "Saved" : "Save"}
      </div>
      <div className={styles.article}>
        <div className={styles.thumbnail} style={{ backgroundImage: `url(${article.image})` }} />
        <div className={styles.text}>
          <h3>{article.title}</h3>
          <p>{article.abstract}</p>
        </div>
      </div>
    </div>
  );
}