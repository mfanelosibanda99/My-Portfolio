"use client";

import { useEffect, useState } from "react";

type TypingTextProps = {
  words: readonly string[];
  start?: boolean; // wait until this is true
  typingSpeed?: number;
  deletingSpeed?: number;
  pause?: number;
};

export default function TypingText({
  words,
  start = true,
  typingSpeed = 80,
  deletingSpeed = 40,
  pause = 1600,
}: TypingTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!start) return;

    const word = words[wordIndex];
    let delay = deleting ? deletingSpeed : typingSpeed;
    if (!deleting && text === word) delay = pause;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else {
        setText(
          deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [start, text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return (
    <span aria-hidden="true">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-0.5 animate-pulse bg-indigo-400 align-middle" />
    </span>
  );
}