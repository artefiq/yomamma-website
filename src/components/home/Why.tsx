"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { Reveal } from "../motion";
import { Icon } from "../Icon";

const problems = [
  {
    icon: "cozy_bed",
    title: "No one to push you",
    body: "You move out for college: no parents, a new city, and no friends yet. The structure that kept you going is gone.",
  },
  {
    icon: "study_laptop",
    title: "Learning alone became normal",
    body: "A generation learned alone through the pandemic, and many still study that way.",
  },
  {
    icon: "tech_handheld",
    title: "Endless distraction",
    body: "Doom-scrolling and games fill the hours meant for work, and the work doesn't get done.",
  },
];

const research = [
  {
    n: 39,
    unit: "studies",
    body: "Learning in small groups beats studying alone, for achievement, persistence and motivation.",
    cite: "Springer, Stanne & Donovan, 1999",
    href: "https://doi.org/10.3102/00346543069001021",
  },
  {
    n: 94,
    unit: "tests",
    body: "A specific plan (“when X happens, I'll do Y”) makes you more likely to reach a goal.",
    cite: "Gollwitzer & Sheeran, 2006",
    href: "https://doi.org/10.1016/S0065-2601(06)38002-1",
  },
];

export function Why() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="font-display text-sm font-black tracking-widest text-ember uppercase">Why accountability</p>
        <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">On your own, the structure disappears.</h2>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {problems.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <div className="h-full rounded-[1.75rem] border border-card-border bg-surface p-6">
              <span aria-hidden className="grid h-14 w-14 place-items-center rounded-2xl bg-mint">
                <Icon name={p.icon} className="h-12 w-12" />
              </span>
              <h3 className="mt-4 text-xl font-black">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 grid items-stretch gap-4 md:grid-cols-[1fr_1fr_1.1fr]">
        {research.map((r, i) => (
          <Reveal key={r.unit} delay={i * 0.12}>
            <figure className="flex h-full flex-col rounded-[1.75rem] bg-ink-fixed p-6 text-white">
              <p className="font-display flex items-baseline gap-2">
                <CountUp to={r.n} className="text-6xl font-black text-gold tabular-nums" />
                <span className="text-xl font-black">{r.unit}</span>
              </p>
              <p className="mt-3 leading-relaxed text-white/80">{r.body}</p>
              <figcaption className="mt-auto pt-4 text-sm">
                <a href={r.href} target="_blank" rel="noopener noreferrer" className="text-white/60 underline underline-offset-2 hover:text-white">
                  {r.cite}
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
        <Reveal delay={0.24}>
          <div className="flex h-full flex-col justify-center rounded-[1.75rem] bg-cream p-6 ring-1 ring-wood/60">
            <p className="font-display text-2xl leading-snug font-black">
              Accountability helps people learn. But asking someone to hold you to it isn&apos;t always easy.
            </p>
            <p className="font-display mt-3 text-2xl font-black text-ember">So we built someone who will.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Counts up from 0 the first time it scrolls into view. Screen readers get the final number. */
function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setShown(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{reduce ? to : shown}</span>
      <span className="sr-only">{to}</span>
    </span>
  );
}
