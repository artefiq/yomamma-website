import Link from "next/link";
import { Reveal } from "../motion";

const promises = [
  { t: "No accounts", b: "No sign-up, no password, no profile on a server." },
  { t: "Your face stays on your phone", b: "Eye tracking is worked out in memory and never recorded, saved or sent." },
  { t: "No ads, no tracking", b: "We don't sell or share data, because we don't collect it." },
];

export function PrivacyStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
      <Reveal>
        <div className="rounded-[2rem] bg-mint p-8 sm:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-display text-sm font-black tracking-widest text-good uppercase">Privacy</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Your buddy watches you. Nobody else does.
              </h2>
            </div>
            <Link href="/privacy" className="font-display w-fit rounded-full border-2 border-ink px-5 py-2.5 font-bold transition-colors hover:bg-ink hover:text-on-ink">
              Read the privacy policy
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {promises.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.1}>
                <li className="h-full rounded-3xl bg-surface p-5">
                  <p className="font-display text-lg font-black">{p.t}</p>
                  <p className="mt-1.5 text-ink-soft">{p.b}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
