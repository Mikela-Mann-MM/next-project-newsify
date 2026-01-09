"use client";

import Image from "next/image";
import { createSearchBar } from "@/components/searchbar/SearchBar";
import logo from "@/img/newsify_logo.png";
import styles from "./header.module.scss";

type Props = {
  isFrontPage?: boolean;
};

export function Header({ isFrontPage = true }: Props) {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Image src={logo} alt="Newsify logo" width={19} height={19} />
        <span>Newsify</span>
      </div>

      {isFrontPage && (
        <div className={styles.search}>
          {createSearchBar()}
        </div>
      )}
    </header>
  );
}


