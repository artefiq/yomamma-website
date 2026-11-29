"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { crew, face, moods, type CrewMember } from "@/content/crew";
import { Reveal, pop } from "../motion";

export function Crew() {
  return (
    <section id="crew" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="font-display text-sm font-black tracking-widest text-ember uppercase">Meet the crew</p>
        <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Four buddies. Four ways to keep you honest.</h2>
        <p className="mt-4 text-lg text-ink-soft">
          Each one is a live, animated character with a real human voice and a habit of following your eyes. Tap a card to
          see their moods.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <dl className="mt-8 flex flex-wrap gap-3">
          {[
            ["18", "expressions"],
            ["10", "poses"],
            ["~50", "recorded lines each"],
          ].map(([n, l]) => (
            <div key={l} className="font-display flex items-baseline gap-2 rounded-full bg-mint px-5 py-2.5">
              <dt className="sr-only">{l}</dt>
              <dd className="text-2xl font-black">{n}</dd>
              <dd className="font-bold text-ink-soft">{l}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {crew.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.08}>
            <CrewCard member={c} />
          </Reveal>
        ))}
        <Reveal delay={crew.length * 0.08}>
          <SecretCard />
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <ToneDemo />
      </Reveal>
    </section>
  );
}

function CrewCard({ member }: { member: CrewMember }) {
  const [m, setM] = useState(0);
  const [hover, setHover] = useState(false);
  const mood = hover && m === 0 ? "happy" : moods[m];
  return (
    <button
      type="button"
      onClick={() => setM((x) => (x + 1) % moods.length)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={`${member.name}, ${member.tagline}. Showing ${mood} mood. Tap for another mood.`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] border border-card-border bg-surface text-left shadow-[0_10px_30px_-18px_var(--shadow)] transition-transform hover:-translate-y-1"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-wall">
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-wood/70" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img
            key={mood}
            src={face(member.id, mood)}
            alt=""
            className="relative h-full w-full object-contain p-3"
            initial={{ scale: 0.8, opacity: 0, rotate: -4 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={pop}
            draggable={false}
          />
        </AnimatePresence>
        <span className="font-display absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-ink-fixed capitalize">
          {mood}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-display text-xl font-black">
          {member.emoji} {member.name}
        </p>
        <p className="text-sm font-semibold text-ink-soft">{member.tagline}</p>
        <p className="mt-3 text-sm text-ink-soft">{member.style}</p>
        <p className="font-display mt-auto pt-4 text-[0.95rem] font-bold">“{member.winLine}”</p>
      </div>
    </button>
  );
}

function SecretCard() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-dashed border-card-border bg-surface/60">
      <div className="relative grid aspect-square w-full place-items-center overflow-hidden bg-track">
        <motion.div
          className="silhouette absolute inset-x-0 bottom-0 h-[92%]"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          role="img"
          aria-label="A locked, secret character shown as a silhouette"
        />
        <div className="absolute grid h-12 w-12 place-items-center rounded-full border-2 border-white/80 bg-ink-fixed/60 text-white">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-display text-xl font-black">???</p>
        <p className="text-sm font-semibold text-ink-soft">A secret study buddy</p>
        <p className="mt-3 text-sm text-ink-soft">Keep focusing, save your gold, and unlock them in the shop. That&apos;s all we&apos;re saying.</p>
      </div>
    </div>
  );
}

const tones = [
  { id: "gentle", label: "Gentle", detail: "Kind and encouraging, always." },
  { id: "tough", label: "Tough love", detail: "Cheeky when you win, straight-talking when you slack." },
  { id: "mix", label: "Mix it up", detail: "Some of each, so you never quite know." },
] as const;

/** The three talking styles, with what each buddy says when you finish a session. */
function ToneDemo() {
  const [tone, setTone] = useState<(typeof tones)[number]["id"]>("gentle");
  const current = tones.find((t) => t.id === tone)!;
  return (
    <div className="mt-12 rounded-[2rem] bg-cream-card p-6 ring-1 ring-wood/60 sm:p-8">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-black">Choose how they talk to you</h3>
          <p className="mt-1 text-ink-soft">{current.detail}</p>
        </div>
        <div role="radiogroup" aria-label="Talking style" className="flex w-fit rounded-full bg-track p-1">
          {tones.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={tone === t.id}
              onClick={() => setTone(t.id)}
              className={`font-display relative rounded-full px-4 py-2 text-sm font-bold transition-colors sm:px-5 ${
                tone === t.id ? "text-on-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              {tone === t.id && (
                <motion.span layoutId="tone-pill" className="absolute inset-0 rounded-full bg-ink" transition={pop} />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
        {crew.map((c, i) => {
          const cheeky = tone === "tough" || (tone === "mix" && i % 2 === 1);
          const line = cheeky ? c.cheeky : c.kind;
          return (
            <li key={c.id} className="flex items-start gap-3">
              <Image src={face(c.id, cheeky ? "unimpressed" : "proud")} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-full bg-mint" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="font-display rounded-2xl rounded-tl-sm bg-surface px-3.5 py-2.5 text-[0.95rem] font-bold shadow-sm"
                >
                  <span className="block text-xs font-black text-ember">{c.name}</span>“{line}”
                </motion.p>
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
