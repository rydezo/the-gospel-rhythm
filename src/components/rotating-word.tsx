"use client";

import { useEffect, useRef } from "react";

const words = [
  "Gratitude",
  "Grace",
  "Peace",
  "Joy",
  "Worship",
  "Rest",
  "Prayer",
  "Faith",
  "Purpose",
  "Love",
  "Generosity",
  "Intentionality",
  "Surrender",
  "Abiding",
  "Contentment",
  "Freedom",
  "Renewal",
  "Fellowship",
  "Devotion",
  "Obedience",
  "Humility",
  "Compassion",
  "Stillness",
  "Simplicity",
  "Faithfulness",
  "Trust",
  "Service",
  "Patience",
  "Reverence",
  "Holiness",
];

export function RotatingWord() {
  const wordListRef = useRef<HTMLSpanElement>(null);
  const hiddenWordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wordElements =
      wordListRef.current?.querySelectorAll<HTMLSpanElement>(".seal-word");
    if (!wordElements) {
      return;
    }

    const startIndex = Math.floor(Math.random() * words.length);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    wordElements.forEach((element, index) => {
      const position = (index - startIndex + words.length) % words.length;
      element.style.animationDelay = `${(position - words.length) * 2}s`;

      if (reduceMotion) {
        element.style.opacity = index === startIndex ? "1" : "0";
      }
    });

    if (hiddenWordRef.current) {
      hiddenWordRef.current.textContent = words[startIndex];
    }
  }, []);

  return (
    <span className="seal-word-slot">
      <span className="visually-hidden" ref={hiddenWordRef}>Gratitude</span>
      <span className="seal-word-list" aria-hidden="true" ref={wordListRef}>
        {words.map((word, index) => (
          <span
            className="seal-word"
            key={word}
            style={{ animationDelay: `${(index - words.length) * 2}s` }}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}
