"use client";

import { motion } from "motion/react";
import { site, type TeamMember } from "@/site.config";
import { Reveal } from "../motion";

/** Hidden when `team` in site.config.ts is empty. */
export function Team() {
  if (site.team.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 pt-4 pb-20 sm:px-6 md:pb-28">
      <Reveal className="max-w-2xl">
        <p className="font-display text-sm font-black tracking-widest text-ember uppercase">The team</p>
        <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">The humans behind the buddies.</h2>
        <p className="mt-4 text-lg text-ink-soft">Five people from the Apple Developer Academy, drawn in the same style as the crew.</p>
      </Reveal>
      <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {site.team.map((m, i) => (
          <Reveal key={m.name} delay={i * 0.09} y={40}>
            <Member member={m} index={i} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function Member({ member: m, index }: { member: TeamMember; index: number }) {
  return (
    <motion.li
      whileHover="hover"
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-card-border bg-surface"
    >
      <div className="relative h-44 overflow-hidden bg-wall sm:h-52">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/rooms/bg_${m.room}.svg`} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover object-[50%_58%] blur-[3px]" draggable={false} />
        <motion.img
          src={m.avatar}
          alt={`Illustrated portrait of ${m.name}`}
          className="absolute bottom-0 left-1/2 h-[120%] w-auto max-w-none -translate-x-1/2"
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          variants={{ hover: { y: -8, rotate: index % 2 ? 3 : -3 } }}
          transition={{ type: "spring", stiffness: 260, damping: 14 }}
          draggable={false}
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="font-display text-xl font-black">{m.name}</p>
        <p className="text-xs font-semibold text-ink-soft">{m.fullName}</p>
        <p className="font-display mt-1 text-sm font-bold text-ember">{m.role}</p>
        <p className="mt-1.5 text-sm text-ink-soft">{m.blurb}</p>
        {(m.linkedin || m.github) && (
          <div className="mt-auto flex gap-2 pt-4">
            {m.linkedin && (
              <a
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${m.name} on LinkedIn`}
                className="grid h-9 w-9 place-items-center rounded-full bg-track transition-colors hover:bg-ink hover:text-on-ink"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z" />
                </svg>
              </a>
            )}
            {m.github && (
              <a
                href={m.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${m.name} on GitHub`}
                className="grid h-9 w-9 place-items-center rounded-full bg-track transition-colors hover:bg-ink hover:text-on-ink"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                  <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z" />
                </svg>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.li>
  );
}
