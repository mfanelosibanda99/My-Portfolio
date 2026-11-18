"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SITE, SOCIALS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";


export default function Hero() {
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
          Hi, I&apos;m{" "}
          <span className="bg-linear-to-r from-indigo-400 to-sky-300 bg-clip-text text-transparent">
            {SITE.name}
          </span>
        </motion.h1>

        <motion.h2
          variants={fadeUp}
          className="mt-4 text-lg font-medium text-white/80 sm:text-2xl"
        >
          {SITE.role}
        </motion.h2>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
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