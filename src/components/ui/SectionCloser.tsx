"use client";

import { motion } from "motion/react";
import type { SectionId } from "@/lib/constants";

type SectionCloserProps = {
  text?: string; // optional: leave it out for just the line
  next: SectionId;
};

export default function SectionCloser({ text, next }: SectionCloserProps) {
  return (
    <div className="py-6">
      {/* Full-width line: solid in the centre, fading to nothing at both edges */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-px w-full bg-linear-to-r from-transparent via-indigo-400 to-transparent"
      />

      {text && (
        <a
          href={`#${next}`}
          className="mt-4 block px-6 text-center text-sm text-white/50 transition hover:text-white"
        >
          {text}
        </a>
      )}
    </div>
  );
}