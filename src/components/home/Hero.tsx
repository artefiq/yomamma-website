"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PhoneClip } from "../PhoneClip";
import { CtaWithQr } from "../CtaButton";
import { easeOut, pop } from "../motion";
import { bust, crew, type Mood } from "@/content/crew";

// Where each face floats around the phone, and how fast it drifts on scroll.
const spots = [
  { className: "left-[-8%] top-[8%] w-[30%]", depth: -60, delay: 0.5, rotate: -8 },
  { className: "right-[-10%] top-[22%] w-[27%]", depth: -110, delay: 0.65, rotate: 7 },
  { className: "left-[-12%] bottom-[18%] w-[28%]", depth: -90, delay: 0.8, rotate: 6 },
  { className: "right-[-6%] bottom-[4%] w-[30%]", depth: -40, delay: 0.95, rotate: -6 },
];

// The speech bubble cycles through the crew's real phone-check lines.
const beats: { who: number; mood: Mood; line: string }[] = crew.map((c, i) => ({
  who: i,
  mood: i % 2 ? "unimpressed" : "worried",
  line: c.phoneLine,
}));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setBeat((b) => (b + 1) % beats.length), 3200);
    return () => clearInterval(t);
  }, [reduce]);

  const speaking = beats[beat];

  return (
    <section ref={ref} className="page-glow relative overflow-hidden">
      <Blobs progress={scrollYProgress} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-20 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:pt-20 md:pb-28">
        <div>
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={pop}
            className="mb-6 inline-block"
          >
            <Image
              src="/brand/app-icon.png"
              alt="Yo! Mamma app icon"
              width={88}
              height={88}
              priority
              className="rounded-[22px] shadow-[0_12px_30px_-8px_var(--shadow)]"
            />
          </motion.div>

          <h1 className="text-[2.6rem] leading-[1.02] font-black tracking-tight sm:text-6xl lg:text-7xl">
            <Words text="Pick your study buddy." />
            <span className="block text-ember">
              <Words text="They'll catch you on your phone." delay={0.35} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
          >
            Yo! Mamma is a study companion for iPhone and iPad. Your buddy sits with you while you focus, watches your eyes through the
            front camera, calls you out when you drift to your phone, and cheers when you finish.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut, delay: 1 }}
            className="mt-8"
          >
            <CtaWithQr />
          </motion.div>
        </div>

        <div className="relative mx-auto w-[min(78vw,320px)] md:w-[340px]">
          <motion.div
            initial={{ y: 60, opacity: 0, rotate: 4 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.2 }}
          >
            <PhoneClip name="picker" label="Choosing a study buddy in the app: Rio, Sunny, Coach Jim, Mira and a locked secret character" eager />
          </motion.div>

          {crew.map((c, i) => (
            <FloatingFace key={c.id} index={i} id={c.id} room={c.room} progress={scrollYProgress} mood={speaking.who === i ? speaking.mood : "idle"} />
          ))}

          <div className="pointer-events-none absolute top-[38%] left-1/2 z-10 w-[118%] -translate-x-1/2" aria-hidden>
            <AnimatePresence mode="wait">
              <motion.div
                key={beat}
                initial={{ opacity: 0, scale: 0.6, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -8 }}
                transition={pop}
                className="font-display relative mx-auto w-fit max-w-full rounded-[1.4rem] bg-ember px-5 py-3 text-center text-base font-extrabold text-white shadow-[0_14px_34px_-10px_rgba(224,85,50,0.7)]"
              >
                <span className="block text-xs font-black tracking-wider uppercase opacity-80">{crew[speaking.who].name}</span>“{speaking.line}”
                <span className="absolute -bottom-2.5 left-8 h-5 w-5 rotate-45 rounded-[3px] bg-ember" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline">
      {text.split(" ").map((w, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: "0.45em" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut, delay: delay + i * 0.06 }}
        >
          {w + (i < text.split(" ").length - 1 ? " " : "")}
        </motion.span>
      ))}
    </span>
  );
}

type MV = ReturnType<typeof useScroll>["scrollYProgress"];

function FloatingFace({ index, id, room, mood, progress }: { index: number; id: string; room: string; mood: Mood; progress: MV }) {
  const s = spots[index];
  const y = useTransform(progress, [0, 1], [0, s.depth]);
  return (
    <motion.div className={`absolute ${s.className}`} style={{ y }}>
      <motion.div
        initial={{ scale: 0, opacity: 0, rotate: s.rotate * 2 }}
        animate={{ scale: 1, opacity: 1, rotate: s.rotate }}
        transition={{ ...pop, delay: s.delay }}
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
          className="relative aspect-square overflow-hidden rounded-full border-4 border-white bg-mint shadow-[0_12px_28px_-10px_rgba(1,50,55,0.45)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/rooms/bg_${room}.svg`} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover object-[50%_58%] blur-[2px]" draggable={false} />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={mood}
              src={bust(id, mood)}
              alt=""
              className="relative h-full w-full origin-[50%_30%] translate-y-[12%] scale-[1.2] object-cover"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              draggable={false}
            />
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Blobs({ progress }: { progress: MV }) {
  const y1 = useTransform(progress, [0, 1], [0, 140]);
  const y2 = useTransform(progress, [0, 1], [0, -80]);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* Soft glows drawn as gradients: a blur filter on a moving layer gets clipped into hard edges. */}
      <motion.div
        style={{ y: y1, background: "radial-gradient(closest-side, var(--mint), transparent)" }}
        className="absolute -top-48 -right-48 h-[36rem] w-[36rem] opacity-80"
      />
      <motion.div
        style={{ y: y2, background: "radial-gradient(closest-side, var(--cream), transparent)" }}
        className="absolute top-1/3 -left-64 h-[40rem] w-[40rem] opacity-70 dark-soft"
      />
    </div>
  );
}
