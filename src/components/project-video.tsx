"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { ProjectVideoSource } from "@/lib/content";

/**
 * A silent looping clip for a project card.
 *
 * There is no `autoPlay` attribute on purpose: playback starts from the effect,
 * so the file is not downloaded until the card is on screen, and visitors who
 * prefer reduced motion get the poster. The button is there because motion that
 * runs longer than five seconds needs a way to stop it (WCAG 2.2.2).
 */
export function ProjectVideo({ video, title }: { video: ProjectVideoSource; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  /** What the visitor asked for. Null until they use the button. */
  const choice = useRef<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;

    const sync = () => {
      const wanted = choice.current ? choice.current === "play" : !reduced.matches;
      // play() rejects when the browser blocks autoplay; the poster stays up.
      if (onScreen && wanted) element.play().catch(() => {});
      else element.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );

    observer.observe(element);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  const toggle = () => {
    const element = ref.current;
    if (!element) return;
    if (element.paused) {
      choice.current = "play";
      element.play().catch(() => {});
    } else {
      choice.current = "pause";
      element.pause();
    }
  };

  const Icon = playing ? Pause : Play;

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={video.poster}
        role="img"
        aria-label={video.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      >
        {video.webm ? <source src={video.webm} type="video/webm" /> : null}
        <source src={video.mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} ${title} preview`}
        className="absolute bottom-2.5 right-2.5 z-10 flex size-8 items-center justify-center rounded-full bg-black/60 text-white transition-colors duration-200 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Icon aria-hidden strokeWidth={2} className="size-3.5" />
      </button>
    </>
  );
}
