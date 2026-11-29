"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { face } from "@/content/crew";
import { Reveal, pop } from "../motion";

// Real notification lines from the app, one buddy per moment of the day.
const messages = [
  { id: "mira", name: "Mira", time: "8:00 AM", text: "Good morning, sweetie. Let's have a good day today.", mood: "happy" },
  { id: "coachJim", name: "Coach Jim", time: "1:00 PM", text: "Recruit! Biology hasn't started. On the line, ten minutes, now!", mood: "unimpressed" },
  { id: "sunny", name: "Sunny", time: "6:30 PM", text: "You finished all 3 tasks today! That's a WIN!", mood: "proud" },
  { id: "rio", name: "Rio", time: "9:00 PM", text: "Good day. You earned the couch. Tap to plan tomorrow.", mood: "happy" },
] as const;

const moments = [
  { when: "Morning", what: "What's on today." },
  { when: "Midday", what: "A nudge, only if you haven't started yet." },
  { when: "All done", what: "A cheer when you finish everything." },
  { when: "Night", what: "How the day went, and a tap to plan tomorrow." },
];

export function Texts() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:py-28">
        <div>
          <Reveal>
            <p className="font-display text-sm font-black tracking-widest text-ember uppercase">Notifications</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">And texts like a mom would.</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Every notification arrives as a message from your buddy, with their face and their voice. They check in
              through the day so you don&apos;t have to remember to.
            </p>
          </Reveal>
          <ol className="mt-8 space-y-3">
            {moments.map((m, i) => (
              <Reveal key={m.when} delay={i * 0.08} y={16}>
                <li className="flex items-center gap-4 rounded-2xl border border-card-border bg-surface px-4 py-3">
                  <span className="font-display w-20 shrink-0 text-sm font-black text-ember">{m.when}</span>
                  <span className="text-ink-soft">{m.what}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mx-auto w-[min(80vw,330px)]">
          <LockScreen />
        </Reveal>
      </div>
    </section>
  );
}

/** An iPhone lock screen where the day's notifications arrive and stack, newest on top. */
function LockScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    // Add one every 2.2 s; after the last, hold, then clear and start the day again.
    const t = setTimeout(
      () => setCount((c) => (c >= messages.length ? 0 : c + 1)),
      count === 0 ? 700 : count >= messages.length ? 3800 : 2200,
    );
    return () => clearTimeout(t);
  }, [inView, reduce, count]);

  const shown = reduce ? messages.length : count;
  const visible = messages.slice(0, shown).reverse();

  return (
    <div
      ref={ref}
      role="img"
      aria-label="An iPhone lock screen showing notifications from the study buddies: Mira says good morning, Coach Jim says Biology hasn't started, Sunny cheers that all tasks are done, and Rio says to plan tomorrow."
      className="relative rounded-[2.6rem] bg-[#0b1413] p-[9px] shadow-[0_30px_60px_-20px_var(--shadow)]"
    >
      <div className="relative aspect-[1206/2622] overflow-hidden rounded-[2.1rem] bg-[radial-gradient(120%_70%_at_20%_0%,#E6C89B_0%,transparent_55%),radial-gradient(90%_60%_at_100%_100%,#E05532_0%,transparent_60%),linear-gradient(160deg,#1E3B31_0%,#013237_55%,#0F1F1D_100%)]">
        <div className="absolute top-[1.6%] left-1/2 h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
        <div className="font-display mt-[17%] text-center text-white">
          <p className="text-[0.95rem] font-bold opacity-85">Tuesday, December 1</p>
          <p className="text-[4.6rem] leading-none font-black tracking-tight opacity-95">9:41</p>
        </div>

        <div className="absolute inset-x-[4%] bottom-[14%]">
          <AnimatePresence initial={false}>
            {visible.map((m, i) => (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: i > 2 ? 0 : 1 - i * 0.12, y: 0, scale: 1 - i * 0.04 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                transition={pop}
                // The newest sits in front; older ones tuck behind it, peeking out underneath.
                style={{ zIndex: 10 - i, top: i > 0 ? `${i * 10}px` : undefined, transformOrigin: "bottom center" }}
                className={`${i === 0 ? "relative" : "absolute inset-x-0"} rounded-[1.1rem] bg-white/75 p-2.5 text-[#111] backdrop-blur-xl`}
              >
                <div className="flex gap-2.5">
                  <div className="relative h-9 w-9 shrink-0">
                    <Image src={face(m.id, m.mood)} alt="" width={36} height={36} className="h-9 w-9 rounded-full bg-[#E0FACB]" />
                    <Image src="/brand/app-icon.png" alt="" width={16} height={16} className="absolute -right-1 -bottom-1 h-4 w-4 rounded-[4px] ring-1 ring-white" />
                  </div>
                  <div className="min-w-0 flex-1 text-[0.78rem] leading-snug">
                    <p className="flex justify-between gap-2">
                      <span className="font-bold">{m.name}</span>
                      <span className="text-[0.7rem] text-black/50">{m.time}</span>
                    </p>
                    <p className="text-black/85">{m.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="absolute bottom-[1.5%] left-1/2 h-[0.6%] w-[36%] -translate-x-1/2 rounded-full bg-white/80" />
      </div>
    </div>
  );
}
