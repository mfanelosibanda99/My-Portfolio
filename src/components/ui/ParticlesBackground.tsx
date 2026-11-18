"use client"; // needed because particles run in the browser

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

export default function ParticlesBackground() {
  const [ready, setReady] = useState(false);

  // Start the particles engine once
useEffect(() => {
  initParticlesEngine(async (engine: Engine) => {
    await loadSlim(engine);
  }).then(() => setReady(true));
}, []);
  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        detectsOn: "window", // reacts to the mouse even with content on top
        events: { onHover: { enable: true, mode: "grab" } },
        modes: { grab: { distance: 160, links: { opacity: 0.5 } } },
      },
      particles: {
        number: { value: 70, density: { enable: true } },
        color: { value: ["#7c8cff", "#5fa8c4"] },
        size: { value: { min: 1, max: 3 } },
        opacity: { value: { min: 0.3, max: 0.8 } },
        links: {
          enable: true,
          color: "#8b9bff",
          distance: 140,
          opacity: 0.25,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.6,
          outModes: { default: "out" },
        },
      },
    }),
    []
  );

  if (!ready) return null;

  return (
    <Particles
      id="particles"
      options={options}
      className="fixed inset-0 -z-10 pointer-events-none"
    />
  );
}