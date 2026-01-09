
"use client";

type Props = {
  onToggle: () => void;
};

export function ButtonDark({ onToggle }: Props) {
  return (
    <button onClick={onToggle}>
      Toggle dark mode
    </button>
  );
}
