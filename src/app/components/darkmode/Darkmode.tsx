"use client";

import { useEffect, useState } from "react";
import { readFromLocalStorage, saveToLocalStorage } from "@/lib/localStorage";

export function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  // Når komponenten mountes, læs localStorage eller browser default
  useEffect(() => {
    const stored = readFromLocalStorage<boolean>("isDarkMode");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(stored ?? prefersDark);
  }, []);

  // Når dark state ændres, opdater body data attribute og localStorage
  useEffect(() => {
    document.documentElement.setAttribute("data-dark", dark.toString());
    saveToLocalStorage("isDarkMode", dark);
  }, [dark]);

  return (
    <label>
      <input
        type="checkbox"
        checked={dark}
        onChange={() => setDark((prev) => !prev)}
      />
      Dark Mode
    </label>
  );
}
