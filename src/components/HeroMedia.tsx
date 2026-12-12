"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "./Icon";

type HeroMediaProps = {
  mp4?: string;
  webm?: string;
  poster?: string;
  image?: string;
};

/**
 * Full-bleed hero background. Plays a muted, looping video when one is configured.
 * - Respects "reduce motion" and data-saver: shows the poster instead of autoplaying.
 * - Always shows the poster/image first, so the page paints fast (good for LCP).
 * - Gives visitors a pause/play button (accessibility requirement for moving content).
 * Falls back to a still image, then to a labelled placeholder.
 */
export function HeroMedia({ mp4, webm, poster, image }: HeroMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [badStills, setBadStills] = useState<string[]>([]);
  const hasVideo = Boolean(mp4 || webm) && !videoFailed;
  const still = [poster, image].find((s) => s && !badStills.includes(s));
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (reduce || saveData) {
      video.pause();
      return;
    }
    video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => undefined);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b5f69]">
      {still ? (
        <Image src={still} alt="" fill priority sizes="100vw" className="object-cover" onError={() => setBadStills((b) => [...b, still as string])} />
      ) : (
        !hasVideo && (
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-sm font-bold tracking-wide text-[#7fc4cb]">
            Hero photo or video: your team at work in a bright, clean space
          </div>
        )
      )}

      {hasVideo && (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          poster={poster}
          aria-hidden="true"
          tabIndex={-1}
          onCanPlay={() => setReady(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {webm && <source src={webm} type="video/webm" onError={() => !mp4 && setVideoFailed(true)} />}
          {mp4 && <source src={mp4} type="video/mp4" onError={() => setVideoFailed(true)} />}
        </video>
      )}

      {hasVideo && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute bottom-4 right-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:bg-white"
        >
          <Icon name={playing ? "pause" : "play"} className="h-5 w-5" strokeWidth={2.4} />
        </button>
      )}
    </div>
  );
}
