"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { PhoneClip } from "../PhoneClip";
import { Reveal } from "../motion";

const facts = [
  { big: "2", small: "gold for every focused minute" },
  { big: "+10", small: "for your first finished session each day" },
  { big: "11", small: "holiday drops with their own rooms and decor" },
  { big: "23", small: "achievements, each with a title to wear" },
];

export function Rewards() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:py-28">
        <div>
          <Reveal>
            <p className="font-display text-sm font-black tracking-widest text-ember uppercase">Rewards & the shop</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Focus pays. In gold.</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Spend it on rooms, pets and decor for the place your buddy lives, from a coffee shop to a science lab. Pets get a
              home of their own, holiday drops come round every year, and the daily deals never repeat.
            </p>
          </Reveal>
          <dl className="mt-10 grid grid-cols-2 gap-4">
            {facts.map((f, i) => (
              <Reveal key={f.small} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-cream-card p-5 ring-1 ring-wood/60">
                  <dt className="sr-only">{f.small}</dt>
                  <dd>
                    <span className="font-display block text-4xl font-black text-gold">{f.big}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{f.small}</span>
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal className="relative mx-auto w-[min(72vw,300px)]">
          <CoinBurst />
          <PhoneClip name="shop" label="The Home screen and the in-app shop, where gold buys rooms, pets and decor" />
        </Reveal>
      </div>
    </section>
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
          className="absolute -mt-4 -ml-4 grid h-8 w-8 place-items-center rounded-full bg-gold text-sm font-black text-[#8A5F00] shadow-[inset_0_-3px_0_rgba(0,0,0,0.15),0_4px_10px_rgba(217,160,25,0.4)] ring-2 ring-[#F5C84C]"
          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
          animate={inView ? { x: c.x, y: c.y, scale: c.s, opacity: 1, rotate: 360 } : undefined}
          transition={{ type: "spring", stiffness: 90, damping: 11, delay: 0.3 + c.d }}
        >
          <motion.span
            animate={inView ? { y: [0, -6, 0] } : undefined}
            transition={{ duration: 2.4 + (i % 4) * 0.3, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          >
            ★
          </motion.span>
        </motion.span>
      ))}
    </div>
  );
}
