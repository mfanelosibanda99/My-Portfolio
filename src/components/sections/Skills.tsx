"use client";

import { motion } from "motion/react";
import type { IconType } from "react-icons";
import {
  FaCss3Alt,
  FaDatabase,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa6";
import {
  SiCanvas,
  SiClaude,
  SiGithubcopilot,
  SiMongodb,
  SiNextdotjs,
  SiOpenid,
  SiTypescript,
} from "react-icons/si";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SKILL_GROUPS } from "@/lib/constants";

// Logo and glow colour for each technology
const BRAND: Record<string, { icon: IconType; color: string }> = {
  HTML: { icon: FaHtml5, color: "#E34F26" },
  CSS: { icon: FaCss3Alt, color: "#2D7FF9" },
  React: { icon: FaReact, color: "#61DAFB" },
  JavaScript: { icon: FaJs, color: "#F7DF1E" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  Python: { icon: FaPython, color: "#4B8BBE" },
  "Node.js": { icon: FaNodeJs, color: "#5FA04E" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  SQL: { icon: FaDatabase, color: "#38BDF8" },
    ChatGPT: { icon: SiOpenid, color: "#10A37F" },
  Claude: { icon: SiClaude, color: "#D97757" },
  GitHub: { icon: FaGithub, color: "#E6EDF3" },
  Git: { icon: FaGitAlt, color: "#F05032" },
  Copilot: { icon: SiGithubcopilot, color: "#A371F7" },
  Figma: { icon: FaFigma, color: "#F24E1E" },
  Canva: { icon: SiCanvas, color: "#00C4CC" },
};
const FALLBACK = { icon: FaDatabase, color: "#818CF8" };

// Decorative "code lines" at the top of each panel
const CODE_LINES = ["w-3/4", "w-1/2", "w-5/6", "w-2/5", "w-2/3", "w-1/3", "w-4/5"];

function SkillPanel({
  name,
  level,
  index,
}: {
  name: string;
  level: number;
  index: number;
}) {
  const { icon: Icon, color } = BRAND[name] ?? FALLBACK;

  return (
    <motion.li
      initial={{ opacity: 0, y: 40, rotateY: -24 }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateY: -10,
        transition: { duration: 0.6, delay: index * 0.08, ease: "easeOut" },
      }}
      whileHover={{
        rotateY: 0,
        y: -12,
        scale: 1.04,
        transition: { duration: 0.3, delay: 0 },
      }}
      viewport={{ once: true, margin: "-60px" }}
      style={{ transformPerspective: 900, "--c": color } as React.CSSProperties}
      className="relative flex min-h-72 w-[calc(50%-0.5rem)] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-linear-to-b from-white/10 to-white/[0.02] p-4 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-(--c) hover:shadow-[0_0_40px_-8px_var(--c)] sm:w-[calc(33.333%-0.667rem)] lg:w-[calc(16.666%-0.834rem)]"
    >
      {/* Fake code lines */}
      <div aria-hidden="true" className="space-y-2">
        {CODE_LINES.map((width, i) => (
          <span
            key={i}
            className={`block h-1.5 rounded-full bg-white/10 ${width}`}
          />
        ))}
      </div>

      {/* Glowing logo */}
      <div className="my-6 flex justify-center">
        <span className="relative flex h-20 w-20 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full opacity-30 blur-2xl"
            style={{ backgroundColor: color }}
          />
          <Icon size={48} color={color} className="relative" aria-hidden="true" />
        </span>
      </div>

      {/* Name, score, and 10-segment meter */}
      <div>
        <div className="flex items-baseline justify-between">
          <h4 className="font-semibold">{name}</h4>
          <span className="text-sm tabular-nums text-white/70">
            {level}
            <span className="text-white/30">/10</span>
          </span>
        </div>

        <div
          role="img"
          aria-label={`${name}: ${level} out of 10`}
          className="mt-3 flex gap-1"
        >
          {Array.from({ length: 10 }, (_, i) => {
            const filled = i < level;
            return (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.08 + i * 0.05 }}
                className="h-2 flex-1 rounded-full"
                style={{
                  backgroundColor: filled ? color : "rgba(255,255,255,0.1)",
                  boxShadow: filled ? `0 0 8px ${color}99` : undefined,
                }}
              />
            );
          })}
        </div>
      </div>
    </motion.li>
  );
}

function WaveLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 160"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-40 w-full -translate-y-1/2 opacity-40"
    >
      <path
        d="M0 90 C150 30 250 150 400 90 S650 30 800 90 S1050 150 1200 90"
        fill="none"
        stroke="rgba(129,140,248,0.6)"
        strokeWidth="1.5"
      />
      <path
        d="M0 110 C180 60 300 160 450 110 S700 60 850 110 S1080 160 1200 110"
        fill="none"
        stroke="rgba(56,189,248,0.35)"
        strokeWidth="1"
      />
    </svg>
  );
}

function SkillRow({
  title,
  skills,
}: {
  title: string;
  skills: readonly { readonly name: string; readonly level: number }[];
}) {
  // Strongest first
  const sorted = [...skills].sort((a, b) => b.level - a.level);

  return (
    <div className="relative isolate mb-20 last:mb-0">
      <WaveLines />

      <Reveal className="mb-8 flex items-end justify-between">
        <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
      </Reveal>

     <ul className="flex flex-wrap justify-center gap-4">
        {sorted.map((skill, i) => (
          <SkillPanel
            key={skill.name}
            name={skill.name}
            level={skill.level}
            index={i}
          />
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Skills" title="What I Work With" />

        {SKILL_GROUPS.map((group) => (
          <SkillRow key={group.title} title={group.title} skills={group.skills} />
        ))}
      </div>
    </section>
  );
}