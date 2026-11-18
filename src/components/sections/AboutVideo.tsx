"use client";

import { useEffect, useRef, useState } from "react";
import { ABOUT_VIDEO } from "@/lib/constants";

export default function AboutVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  // If the file is missing, show the "MS" box instead of an empty frame
 useEffect(() => {
  const video = videoRef.current;
  if (!video) return;

  video.muted = true; // makes sure the browser sees it as muted
  if (video.error) setFailed(true);
}, []);

  return (
    <div className="mx-auto aspect-square w-56 overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-indigo-500/20 to-sky-400/10 md:w-full">
      {failed ? (
        <div className="flex h-full items-center justify-center text-5xl font-bold text-white/70">
          MS
        </div>
      ) : (
        <video
          ref={videoRef}
          src={ABOUT_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          aria-label="Short looping video of me"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}