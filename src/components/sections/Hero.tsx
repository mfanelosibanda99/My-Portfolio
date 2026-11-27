"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import TypingText from "@/components/ui/TypingText";
import { useTyped } from "@/hooks/useTyped";
import { CV_FILENAME, CV_URL, SITE, SOCIALS, TYPED_ROLES } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";

// Change "Hello, I’m " here if you want different wording
const GREETING = "Hello, I’m ";
const HEADING = GREETING + SITE.name;

function Cursor() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-[0.9em] w-0.5 animate-pulse bg-indigo-400 align-middle"
    />
  );
}

export default function Hero() {
  // Greeting + name types once, then the role titles start looping
  const headingCount = useTyped(HEADING, { speed: 55, delay: 700 });
  const headingDone = headingCount >= HEADING.length;

  const greetingLength = GREETING.length;
  const nameCount = Math.max(0, headingCount - greetingLength);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-6 pt-24"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.h1
          variants={fadeUp}
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          <span className="sr-only">{HEADING}</span>
          <span aria-hidden="true">
            {GREETING.slice(0, headingCount)}
            {headingCount < greetingLength && <Cursor />}
            <span className="invisible">{GREETING.slice(headingCount)}</span>
            <span className="bg-linear-to-r from-indigo-400 to-sky-300 bg-clip-text text-transparent">
              {SITE.name.slice(0, nameCount)}
              {headingCount >= greetingLength && !headingDone && <Cursor />}
              <span className="invisible">{SITE.name.slice(nameCount)}</span>
            </span>
          </span>
        </motion.h1>

        <motion.h2
          variants={fadeUp}
          className="mt-4 min-h-8 text-lg font-medium text-white/80 sm:text-2xl"
        >
          <span className="sr-only">{SITE.role}</span>
          <TypingText words={TYPED_ROLES} start={headingDone} />
        </motion.h2>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col flex-wrap justify-center gap-3 sm:flex-row"
        >
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-medium transition hover:bg-indigo-400"
          >
            Explore My Work
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium transition hover:bg-white/10"
          >
            Get In Touch
          </a>
          <a
            href={CV_URL}
            download ={CV_FILENAME}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/10 px-6 py-3 text-sm font-medium text-indigo-200 transition hover:bg-indigo-500/20"
          >
            <Download size={16} />
            Download CV
          </a>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-8 flex items-center gap-4">
          <a
            href={SOCIALS.github}
            aria-label="GitHub"
            className="rounded-full border border-white/10 p-3 text-white/70 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
          >
            <GithubIcon />
          </a>
          <a
            href={SOCIALS.linkedin}
            aria-label="LinkedIn"
            className="rounded-full border border-white/10 p-3 text-white/70 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
          >
            <LinkedinIcon />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.5, duration: 0.5 },
          y: { delay: 1.5, duration: 1.6, repeat: Infinity },
        }}
        className="absolute bottom-8 text-white/50 hover:text-white"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}