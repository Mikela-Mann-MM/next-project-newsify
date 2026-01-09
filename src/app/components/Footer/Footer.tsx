"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./footer.module.scss";

type NavItem = {
  href: string;
  icon: string;
  label: string;
};

const navItems: NavItem[] = [
  { href: "#home", icon: "fa-solid fa-house", label: "Home" },
  { href: "#archive", icon: "icon--bookmark fa-regular fa-bookmark", label: "Archive" },
  { href: "#popular", icon: "fa-regular fa-star", label: "Popular" },
  { href: "#settings", icon: "fa-solid fa-gear", label: "Settings" },
];

export function Footer() {
  const [currentHash, setCurrentHash] = useState("#home");

  useEffect(() => {
    const updateHash = () => setCurrentHash(window.location.hash || "#home");

    // Initial
    updateHash();

    window.addEventListener("hashchange", updateHash);

    return () => {
      window.removeEventListener("hashchange", updateHash);
    };
  }, []);

  return (
    <nav className={styles.bottomNav}>
      <ul className={styles.navMenu}>
        {navItems.map((item) => (
          <li key={item.href} className={styles.navItem}>
            <Link href={item.href} className={currentHash === item.href ? styles.active : ""}>
              <i className={item.icon}></i> {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
