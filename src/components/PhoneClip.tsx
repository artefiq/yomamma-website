"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Base name in /public/clips: <name>.mp4 (HEVC), <name>.webm (VP9), <name>.jpg (poster). */
  name: string;
  label: string;
  className?: string;
  /** Load straight away (the hero), instead of when scrolled near. */
  eager?: boolean;
};

function prefersLight() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  const c = nav.connection;
  return Boolean(c?.saveData || (c?.effectiveType && /2g/.test(c.effectiveType)));
}

/**
 * A screen recording inside an iPhone frame. The video only downloads when it's near the viewport,
 * plays while visible, and never loads on Data Saver or very slow connections (the poster stays).
 * With Reduce Motion it waits for a tap.
 */
export function PhoneClip({ name, label, className = "", eager = false }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  const visibleNow = useRef(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el || prefersLight()) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) userPaused.current = true;

    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          near.disconnect();
        }
      },
      { rootMargin: eager ? "2000px" : "300px" },
    );
    const visible = new IntersectionObserver(
      ([e]) => {
        visibleNow.current = e.isIntersecting;
        const v = video.current;
        if (!v) return;
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    near.observe(el);
    visible.observe(el);
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, [eager]);

  const toggle = () => {
    const v = video.current;
    if (!v) {
      setLoad(true);
      userPaused.current = false;
      return;
    }
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <div className="relative rounded-[2.6rem] bg-[#0b1413] p-[9px] shadow-[0_30px_60px_-20px_var(--shadow),0_0_0_1px_rgba(255,255,255,0.08)_inset]">
        <div className="relative aspect-[1206/2622] overflow-hidden rounded-[2.1rem] bg-wall">
          {load ? (
            <video
              ref={video}
              className="absolute inset-0 h-full w-full object-cover"
              poster={`/clips/${name}.jpg`}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={label}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onCanPlay={(e) => {
                if (visibleNow.current && !userPaused.current) e.currentTarget.play().catch(() => {});
              }}
            >
              <source src={`/clips/${name}.mp4`} type='video/mp4; codecs="hvc1"' />
              <source src={`/clips/${name}.webm`} type="video/webm" />
            </video>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/clips/${name}.jpg`} alt={label} className="absolute inset-0 h-full w-full object-cover" loading={eager ? "eager" : "lazy"} />
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause: ${label}` : `Play: ${label}`}
        className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-ink-fixed/80 text-white backdrop-blur transition-opacity hover:bg-ink-fixed"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
          {playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
        </svg>
      </button>
    </div>
  );
}
