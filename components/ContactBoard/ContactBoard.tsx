"use client";

import { useState } from "react";
import styles from "./ContactBoard.module.css";


const options = [
  "I HAVE AN IDEA",
  "I HAVE A PROBLEM",
  "I NEED A WEBSITE",
  "I NEED A BRAND",
  "I NEED A PRODUCT",
  "I'M NOT SURE WHAT I NEED",
];

export default function ContactBoard() {
  const [selected, setSelected] = useState("");

  return (
    <div className={styles.board}>
      <div className={styles.options}>
        {options.map((option) => (
          <button
            key={option}
            className={`${styles.option} ${
              selected === option ? styles.active : ""
            }`}
            onClick={() => setSelected(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {selected && (
        <form className={styles.form}>
          <div className={styles.connectionStatus}>
            CONNECTED: {selected}
          </div>

          <input
            type="text"
            placeholder="Your name"
            className={styles.input}
          />

          <input
            type="email"
            placeholder="Email address"
            className={styles.input}
          />

          <input
            type="tel"
            placeholder="Phone number"
            className={styles.input}
          />

          <textarea
            placeholder="Tell us what's on your mind..."
            className={styles.textarea}
          />

          <button type="submit" className={styles.submit}>
            START CONVERSATION
          </button>
        </form>
      )}
    </div>
  );
}