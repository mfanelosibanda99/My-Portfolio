"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download,Menu, X } from "lucide-react";
import { CV_FILENAME, CV_URL,NAV_LINKS, SITE } from "@/lib/constants";
import { useActiveSection } from "@/hooks/useActiveSection";



const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Switch to the glass style once the user scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4"
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex max-w-5xl items-center justify-between px-5 py-3 transition-all duration-300 ${
          scrolled
            ? "mt-3 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl"
            : "mt-0 border border-transparent bg-transparent"
        }`}
      >
        {/* Logo */}
        <a
  href="#home"
  className="flex items-baseline gap-1 text-lg font-semibold tracking-tight"
>
  {SITE.name.split(" ")[0]}
  <motion.span
    aria-hidden="true"
    className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-400"
    animate={{
      scale: [1, 1.4, 1, 1.25, 1],
      boxShadow: [
        "0 0 0 0 rgba(129,140,248,0.6)",
        "0 0 10px 3px rgba(129,140,248,0.6)",
        "0 0 0 0 rgba(129,140,248,0.2)",
        "0 0 8px 2px rgba(129,140,248,0.5)",
        "0 0 0 0 rgba(129,140,248,0)",
      ],
    }}
    transition={{
      duration: 1.2,
      times: [0, 0.15, 0.3, 0.45, 1],
      repeat: Infinity,
      repeatDelay: 0.8,
      ease: "easeInOut",
    }}
  />
</a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <a
       
  href={CV_URL}
  download ={CV_FILENAME}
  className="hidden items-center gap-2 rounded-full border border-indigo-400/40 px-4 py-2 text-sm text-indigo-200 transition hover:bg-indigo-500/20 md:inline-flex"
>
  <Download size={14} />
  CV
</a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-full p-2 text-white/80 hover:bg-white/10 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-5xl rounded-2xl border border-white/10 bg-black/70 p-2 backdrop-blur-xl md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-sm ${
                    active === link.id
                      ? "bg-white/10 text-white"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
  <a
    href={CV_URL}
    download ={CV_FILENAME}
    className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-indigo-200"
  >
    <Download size={14} />
    Download CV
  </a>
</li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}