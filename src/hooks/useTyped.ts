"use client";

import { useEffect, useState } from "react";

type Options = {
  speed?: number; // milliseconds per character
  delay?: number; // wait before starting
  enabled?: boolean; // lets one typing effect wait for another
};

export function useTyped(
  text: string,
  { speed = 60, delay = 0, enabled = true }: Options = {}
) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    let interval: ReturnType<typeof setInterval> | undefined;

    const start = setTimeout(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        setCount(text.length);
        return;
      }

      let i = 0;
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }, delay);

    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, delay, enabled]);

  return count; // how many characters are visible so far
}