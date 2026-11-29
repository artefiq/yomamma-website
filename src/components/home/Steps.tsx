"use client";

import { motion } from "motion/react";
import { Reveal, easeOut } from "../motion";

const steps = [
  {
    n: "1",
    title: "Plan",
    body: "Tell your buddy what you're working on (type it or say it), when it's due and which days you study. You get one focus session per study day, and Home shows today's next step.",
    visual: <PlanVisual />,
  },
  {
    n: "2",
    title: "Focus",
    body: "Start a session and the room dims. Pause for interruptions, take a coffee or bathroom break, or tap “Finish & check in” when you're done early.",
    visual: <ClockVisual />,
  },
  {
    n: "3",
    title: "Check in",
    body: "Say what actually happened: finished, some progress, or no work done. Your buddy answers in voice, partial progress is saved, and the plan adjusts.",
    visual: <CheckVisual />,
  },
];

export function Steps() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="font-display text-sm font-black tracking-widest text-ember uppercase">How it works</p>
        <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Plan it. Focus. Own up.</h2>
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.12}>
            <article className="flex h-full flex-col rounded-[1.75rem] bg-cream-card p-6 ring-1 ring-wood/60">
              <div className="grid h-40 place-items-center rounded-2xl bg-cream">{s.visual}</div>
              <p className="font-display mt-6 text-sm font-black text-ember">STEP {s.n}</p>
              <h3 className="mt-1 text-2xl font-black">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function PlanVisual() {
  const rows = ["Biology · 5 pages", "History · 2 chapters", "Maths · 12 problems"];
  return (
    <div className="w-[78%] space-y-2" aria-hidden>
      {rows.map((r, i) => (
        <motion.div
          key={r}
          initial={{ x: -24, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easeOut, delay: 0.2 + i * 0.15 }}
          className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-ink-fixed shadow-sm"
        >
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.7 + i * 0.2 }}
            className={`grid h-4 w-4 place-items-center rounded-full ${i === 0 ? "bg-[#2A7A3B]" : "border-2 border-[#BFCBCD]"}`}
          />
          {r}
        </motion.div>
      ))}
    </div>
  );
}

function ClockVisual() {
  return (
    <div className="relative" aria-hidden>
      <div className="rounded-2xl border-4 border-[#E6C89B] bg-[#FCE7CB] px-6 py-3 shadow-[0_6px_0_#D8B784]">
        <motion.p
          className="font-display text-4xl font-black text-ink-fixed tabular-nums"
          initial={{ opacity: 0.4 }}
          whileInView={{ opacity: [0.4, 1] }}
          viewport={{ once: true }}
        >
          <Countdown />
        </motion.p>
      </div>
    </div>
  );
}

function Countdown() {
  // A small looping tick, purely decorative.
  return (
    <motion.span
      animate={{ opacity: [1, 1, 0.55, 1] }}
      transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.55, 1] }}
    >
      24:59
    </motion.span>
  );
}

function CheckVisual() {
  const opts = [
    { t: "Finished", c: "bg-[#2A7A3B]" },
    { t: "Some progress", c: "bg-[#D9A019]" },
    { t: "No work done", c: "bg-[#BFCBCD]" },
  ];
  return (
    <div className="w-[78%] space-y-2" aria-hidden>
      {opts.map((o, i) => (
        <motion.div
          key={o.t}
          initial={{ y: 14, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: easeOut, delay: 0.2 + i * 0.12 }}
          className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${
            i === 0 ? "bg-[#013237] text-white" : "bg-white text-ink-fixed"
          }`}
        >
          <span className={`h-3 w-3 rounded-full ${o.c}`} />
          {o.t}
        </motion.div>
      ))}
    </div>
  );
}
