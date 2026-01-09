"use client";

import { useState, useRef } from "react";
import styles from "./newsCard.module.scss";
import { saveToLocalStorage } from "@/components/localstorage/localStorage";
import Image from "next/image";
import logo from "@/assets/newsify_logo.png";

export type Article = {
  title: string;
  abstract: string;
  image: string;
};

type NewsCardProps = {
  article: Article;
  onDelete?: () => void;
};

export function NewsCard({ article, onDelete }: NewsCardProps) {
  const [saved, setSaved] = useState(false);
  const [offset, setOffset] = useState(0);
  const startX = useRef<number | null>(null);

  function handleSave() {
    saveToLocalStorage(article.title.toLowerCase(), article);
    setSaved(true);
    setOffset(0);
  }

  function handleTouchStart(e: React.TouchEvent) {
    startX.current = e.touches[0].clientX;
  }

  function handleTouchMove(e: React.TouchEvent) {
    if (startX.current === null) return;
    setOffset(e.touches[0].clientX - startX.current);
  }

  function handleTouchEnd() {
    if (offset < -50) {
      setOffset(-80);
    } else if (offset > 50) {
      setOffset(80);
    } else {
      setOffset(0);
    }
    startX.current = null;
  }

  return (
    <div className={styles.articleWrapper}>
      <button className={styles.saveButton} onClick={handleSave}>
        {saved ? "★" : "☆"}
      </button>

      <button className={styles.deleteButton} onClick={onDelete}>
        🗑
      </button>

      <div
        className={styles.article}
        style={{ transform: `translateX(${offset}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={styles.thumbnail}
          style={{ backgroundImage: `url(${article.image})` }}
        />

        <div className={styles.text}>
          <h3>{article.title}</h3>
          <p>{article.abstract}</p>
        </div>
      </div>
    </div>
  );
}
