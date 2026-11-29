"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { PhoneClip } from "../PhoneClip";
import { Reveal, easeOut } from "../motion";
import { Icon } from "../Icon";

const features = [
  { title: "Plans that adapt", body: "Miss a day and your plan works out the rest, so the finish date still holds.", visual: <AdaptVisual /> },
  { title: "Break it down", body: "Apple Intelligence splits a big task into small, session-sized steps you can edit.", visual: <BreakVisual /> },
  { title: "Earn gold", body: "2 gold for every focused minute, plus bonuses for your first session of the day.", visual: <GoldVisual /> },
  { title: "Decorate the room", body: "Rooms, decor, pets and holiday drops for the place your buddy lives.", visual: <RoomVisual /> },
  { title: "Streaks and badges", body: "23 achievements, titles to wear, ranks, and a year-long heatmap.", visual: <StreakVisual /> },
  { title: "Widgets and sharing", body: "Home and Lock Screen widgets, and story-sized cards to show off a streak.", visual: <WidgetVisual /> },
];

export function Rewards() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal className="max-w-2xl">
          <p className="font-display text-sm font-black tracking-widest text-ember uppercase">Keep going</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Built to keep you coming back.</h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_300px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 0.08 + Math.floor(i / 2) * 0.06}>
                <article className="flex h-full flex-col rounded-[1.5rem] bg-cream-card p-5 ring-1 ring-wood/60">
                  <div className="grid h-24 place-items-center overflow-hidden rounded-2xl bg-surface/70" aria-hidden>
                    {f.visual}
                  </div>
                  <h3 className="mt-4 text-xl font-black">{f.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{f.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="relative mx-auto w-[min(72vw,300px)]">
            <CoinBurst />
            <PhoneClip name="shop" label="The Home screen and the in-app shop, where gold buys rooms, pets and decor" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Small looping visuals, one per card (decorative) ---------- */

const loop = { repeat: Infinity, repeatDelay: 1.6 } as const;

function AdaptVisual() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div className="flex gap-1.5">
      {days.map((d, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <motion.div
            className="w-5 rounded-md"
            initial={{ height: 18, backgroundColor: "#8CBF78" }}
            animate={
              i === 2
                ? { height: [18, 18, 6, 6, 18], backgroundColor: ["#8CBF78", "#8CBF78", "#BFCBCD", "#BFCBCD", "#8CBF78"] }
                : i > 2 && i < 5
                  ? { height: [18, 18, 18, 26, 18] }
                  : {}
            }
            transition={{ duration: 3.2, times: [0, 0.2, 0.35, 0.6, 1], ease: "easeInOut", ...loop }}
          />
          <span className="text-[0.6rem] font-bold text-ink-soft">{d}</span>
        </div>
      ))}
    </div>
  );
}

function BreakVisual() {
  const steps = ["Read 5.1", "Key terms", "Recall"];
  return (
    <div className="flex w-[85%] flex-col items-center gap-1.5">
      <motion.div
        className="w-full rounded-lg bg-[#013237] px-2 py-1 text-center text-[0.7rem] font-bold text-white"
        animate={{ opacity: [1, 1, 0.35, 0.35, 1] }}
        transition={{ duration: 3.4, times: [0, 0.2, 0.3, 0.85, 1], ...loop }}
      >
        <Icon name="weather_stars" className="mr-1 h-3.5 w-3.5 align-[-2px]" />Study chapter 5
      </motion.div>
      <div className="flex gap-1.5">
        {steps.map((s, i) => (
          <motion.span
            key={s}
            className="rounded-md bg-[#E0FACB] px-1.5 py-0.5 text-[0.62rem] font-bold text-[#013237]"
            animate={{ opacity: [0, 0, 1, 1, 0], y: [-8, -8, 0, 0, 0] }}
            transition={{ duration: 3.4, times: [0, 0.22 + i * 0.06, 0.32 + i * 0.06, 0.85, 1], ...loop }}
          >
            {s}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function GoldVisual() {
  return (
    <div className="relative">
      <Icon name="rewards_coin" className="h-14 w-14" />
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="font-display absolute top-0 left-1/2 -translate-x-1/2 text-sm font-black text-gold"
          animate={{ y: [0, -34], opacity: [0, 1, 0] }}
          transition={{ duration: 1.6, delay: i * 0.55, repeat: Infinity, ease: "easeOut" }}
        >
          +2
        </motion.span>
      ))}
    </div>
  );
}

function RoomVisual() {
  const items = ["plant_monstera", "cozy_sofa", "cat_orange_idle", "wall_photoFrames", "halloween_jackOLantern"];
  return (
    <div className="flex items-end gap-1.5">
      {items.map((it, i) => (
        <motion.span
          key={it}
          animate={{ y: [-30, 0, 0, -30], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 3.6, times: [0, 0.15 + i * 0.05, 0.85, 1], delay: i * 0.12, ease: easeOut, ...loop }}
        >
          <Icon name={it} className="h-10 w-10" />
        </motion.span>
      ))}
    </div>
  );
}

function StreakVisual() {
  const cells = Array.from({ length: 21 }, (_, i) => ["#E3EADF", "#C3DDAA", "#8CBF78", "#4F9068", "#013237"][(i * 7 + 3) % 5]);
  return (
    <div className="flex items-center gap-3">
      <motion.span className="origin-bottom" animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>
        <Icon name="rewards_streakFlame" className="h-10 w-10" />
      </motion.span>
      <div className="grid grid-cols-7 gap-[3px]">
        {cells.map((c, i) => (
          <motion.span
            key={i}
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: c }}
            animate={{ opacity: [0.2, 1, 1, 0.2] }}
            transition={{ duration: 3.4, times: [0, 0.1 + (i / 21) * 0.4, 0.85, 1], ...loop }}
          />
        ))}
      </div>
    </div>
  );
}

function WidgetVisual() {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-[#013237] px-2.5 py-1.5 text-[0.65rem] leading-tight font-bold text-white">
        <Icon name="rewards_streakFlame" className="h-3.5 w-3.5 align-[-2px]" /> 12 · 45 min today
        <span className="block font-semibold text-white/70">Next: Biology</span>
      </div>
      <svg viewBox="0 0 40 40" width="44" height="44">
        <circle cx="20" cy="20" r="16" fill="none" stroke="#DFE6DA" strokeWidth="5" />
        <motion.circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="#2A7A3B"
          strokeWidth="5"
          strokeLinecap="round"
          transform="rotate(-90 20 20)"
          animate={{ pathLength: [0, 0.8, 0.8, 0] }}
          transition={{ duration: 3.2, times: [0, 0.4, 0.85, 1], ...loop }}
        />
        <text x="20" y="24" textAnchor="middle" fontSize="11" fontWeight="800" fill="#2A7A3B">
          12
        </text>
      </svg>
    </div>
  );
}

const coins = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  const r = 150 + (i % 3) * 30;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.9, d: i * 0.03, s: 0.7 + (i % 3) * 0.2 };
});

/** Gold coins that burst out from behind the phone when it scrolls into view. */
function CoinBurst() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -z-0">
      {coins.map((c, i) => (
        <motion.span
          key={i}
          className="absolute -mt-5 -ml-5 h-10 w-10"
          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
          animate={inView ? { x: c.x, y: c.y, scale: c.s, opacity: 1, rotate: 360 } : undefined}
          transition={{ type: "spring", stiffness: 90, damping: 11, delay: 0.3 + c.d }}
        >
          <motion.span
            animate={inView ? { y: [0, -6, 0] } : undefined}
            transition={{ duration: 2.4 + (i % 4) * 0.3, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            className="block"
          >
            <Icon name="rewards_coin" className="h-10 w-10 drop-shadow-[0_4px_8px_rgba(217,160,25,0.45)]" />
          </motion.span>
        </motion.span>
      ))}
    </div>
  );
}
