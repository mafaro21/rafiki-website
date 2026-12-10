"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

const fade = { duration: 0.45, ease: "easeInOut" } as const;

export default function HeroVisual({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(panel, { amount: 0.65, once: true });
  const [showVideo, setShowVideo] = useState(false);
  const [playback, setPlayback] = useState<"idle" | "playing" | "paused" | "ended">("idle");

  useEffect(() => {
    if (!inView) return;
    const timer = window.setTimeout(() => setShowVideo(true), 2000);
    return () => window.clearTimeout(timer);
  }, [inView]);

  useEffect(() => {
    const clip = video.current;
    if (!showVideo || reducedMotion || !clip) return;
    void clip.play().catch(() => { /* The poster stays visible if playback is unavailable. */ });
    return () => clip.pause();
  }, [showVideo, reducedMotion]);

  const transition = reducedMotion ? { duration: 0 } : fade;

  function togglePlayback() {
    const clip = video.current;
    if (!clip) return;
    if (clip.paused) void clip.play().catch(() => {});
    else clip.pause();
  }

  return (
    <div className="hero-visual" ref={panel}>
      <motion.div
        className="hero-visual-layer"
        aria-hidden="true"
        initial={false}
        animate={{ opacity: showVideo ? 0 : 1 }}
        transition={transition}
      >
        <div className="hero-emblem">{children}</div>
      </motion.div>
      <motion.div
        className="hero-visual-layer hero-footage"
        aria-hidden="true"
        initial={false}
        animate={{ opacity: showVideo ? 1 : 0 }}
        transition={transition}
      >
        <video
          ref={video}
          src="/rafiki-cash-counter.mp4"
          poster="/rafiki-cash-counter.webp"
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          onPlaying={() => setPlayback("playing")}
          onPause={() => setPlayback(video.current?.ended ? "ended" : "paused")}
          onEnded={() => setPlayback("ended")}
        />
      </motion.div>
      {showVideo && !reducedMotion && (playback === "playing" || playback === "paused") && (
        <button type="button" className="hero-playback" onClick={togglePlayback} aria-label={playback === "paused" ? "Resume video" : "Pause video"}>
          <span className={playback === "paused" ? "playback-play" : "playback-pause"} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
