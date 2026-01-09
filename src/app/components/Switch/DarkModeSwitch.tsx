"use client";

import { useState, useEffect } from "react";
import styles from "./switch.module.scss";

type Props = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
};

export function Switch({ checked = false, onChange }: Props) {
  const [isChecked, setIsChecked] = useState(checked);

  const handleToggle = () => {
    setIsChecked(prev => {
      const newState = !prev;
      if (onChange) onChange(newState);
      return newState;
    });
  };

  return (
    <label className={styles.switch}>
      <input type="checkbox" checked={isChecked} onChange={handleToggle} />
      <span className={`${styles.slider} ${styles.round}`}></span>
    </label>
  );
}
