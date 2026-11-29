"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { PhoneClip } from "../PhoneClip";
import { Reveal, pop } from "../motion";

const points = [
  {
    title: "Your buddy follows your eyes",
    body: "On iPhones with Face ID, the front camera tracks where you're looking. The session shows whether your eyes are on your work, and how much of the time they were.",
  },
  {
    title: "Look at your phone, hear about it",
    body: "Stare at the screen for more than about a second and a half and you get a warning straight away. Studying on it? Tap “Using it to study” for ten quiet minutes.",
  },
  {
    title: "Pick it up, get yelled at",
    body: "Set the phone down when you start. Lift it mid-session and your buddy notices, and won't let it go until it's resting again.",
  },
  {
    title: "Leaving the app counts",
    body: "Swiping away to something else mid-session is a distraction too, and your buddy reacts more firmly.",
  },
];

const alerts = [
  { title: "Eyes off the phone", body: "Look back at your work and Sunny will let it go." },
  { title: "Put the phone down", body: "Set it back down and Sunny will let it go." },
];

export function Warning() {
  return (
    <section className="relative overflow-hidden bg-ink-fixed text-white">
      <div aria-hidden className="absolute inset-0 opacity-30 [background:radial-gradient(60%_50%_at_80%_20%,#E05532_0%,transparent_60%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:py-28">
        <Reveal className="relative mx-auto w-[min(72vw,300px)] md:order-none">
          <PhoneClip name="focus" label="A focus session: Sunny warns the student to look away from the phone and to put it down" />
          <AlertLoop />
        </Reveal>

        <div>
          <Reveal>
            <p className="font-display text-sm font-black tracking-widest text-[#F2B39F] uppercase">Focus mode</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
              “Wait! Study stuff <span className="text-gold">or side quest?”</span>
            </h2>
            <p className="mt-4 text-lg text-white/75">
              Pick 10 to 60 minutes. Your buddy sits at a table in your room, the lights dim, and the wall clock starts counting
              down. Then they keep an eye on you. Literally.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <li className="h-full rounded-3xl bg-white/[0.07] p-5 ring-1 ring-white/10">
                  <p className="font-display text-lg font-black">{p.title}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-white/70">{p.body}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The app's warning banner, sliding in and out next to the phone. */
function AlertLoop() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setInterval(() => {
      setShown((s) => {
        if (s) return false;
        setI((x) => (x + 1) % alerts.length);
        return true;
      });
    }, 1800);
    return () => clearInterval(t);
  }, [inView, reduce]);

  const a = alerts[i];
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute -right-6 bottom-[22%] w-[78%] sm:-right-16">
      <AnimatePresence>
        {shown && (
          <motion.div
            key={i}
            initial={{ x: 40, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 20, opacity: 0 }}
            transition={pop}
            className="rounded-2xl bg-[#FCE7CB] p-3.5 text-ink-fixed shadow-[0_20px_40px_-12px_rgba(0,0,0,0.5)]"
          >
            <p className="font-display flex items-center gap-1.5 text-sm font-black text-[#C13D1C]">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                <path d="M12 2 1 21h22L12 2zm1 15h-2v-2h2v2zm0-4h-2V9h2v4z" />
              </svg>
              {a.title}
            </p>
            <p className="mt-1 text-xs text-ink-fixed/75">{a.body}</p>
            <div className="mt-2.5 flex gap-2 text-[0.7rem] font-bold">
              <span className="rounded-full border border-ink-fixed/40 px-2.5 py-1">Using it to study</span>
              <span className="rounded-full bg-ink-fixed px-2.5 py-1 text-white">Take a break</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
