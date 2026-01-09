"use client";

import { useState, ChangeEvent } from "react";
import styles from "./searchbar.module.scss";

type Props = {
  onSearch?: (term: string) => void;
};

export function SearchBar({ onSearch }: Props) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (onSearch) {
      onSearch(term);
    }
  };

  return (
    <input
      type="text"
      className={styles.search}
      placeholder="Search news"
      value={searchTerm}
      onChange={handleInput}
    />
  );
}
