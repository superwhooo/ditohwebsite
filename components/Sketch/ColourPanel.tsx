"use client";

import styles from "./ColourPanel.module.css";

type Props = {
  colour: string;
  onChange: (colour: string) => void;
  onReset: () => void;
};

export default function ColourPanel({
  colour,
  onChange,
  onReset,
}: Props) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span
          className={styles.swatch}
          style={{ background: colour }}
        />

        <span>{colour.toUpperCase()}</span>
      </div>

      <input
        className={styles.picker}
        type="color"
        value={colour}
        onChange={(e) => onChange(e.target.value)}
      />

      <button
        className={styles.reset}
        onClick={onReset}
      >
        Restore Defaults
      </button>
    </div>
  );
}