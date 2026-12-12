import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { Reveal } from "@/components/motion";
import { CrewAvatar } from "@/components/CrewAvatar";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Yo! Mamma, the study buddy app for iPhone and iPad. Email the team or read the common questions.",
};

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "Why does Yo! Mamma need the camera?",
    a: "During a focus session your buddy uses the front camera to follow your eyes and notice when you're looking at your phone. Nothing is recorded, saved or sent anywhere. The camera turns off when the session ends.",
  },
  {
    q: "Which devices does it work on?",
    a: "Yo! Mamma is free on the App Store for iPhone and iPad, and requires iOS 27 or later.",
  },
  {
    q: "Eye tracking isn't working on my device.",
    a: "Eye tracking needs an iPhone or iPad with Face ID (the TrueDepth camera). Check that Yo! Mamma is allowed to use the camera in Settings › Privacy & Security › Camera, keep your face within view of the front camera, and make sure the room isn't too dark. Everything else in the app works without it.",
  },
  {
    q: "My buddy keeps yelling “Put the phone down”.",
    a: "That's the pick-up detector: it notices when the phone is lifted or tilted mid-session. Set the phone flat and still and it clears. You can switch it off in ⚙︎ Settings.",
  },
  {
    q: "I'm studying on my phone. How do I stop the warnings?",
    a: "When the warning appears, tap “Using it to study”. Your buddy stays quiet about the screen for the next 10 minutes.",
  },
  {
    q: "Do I need an account?",
    a: "No. There's no sign-up and no login. Your plans, progress and room live on your device.",
  },
  {
    q: "What happens to my progress if I delete the app?",
    a: "Because everything is stored only on your device, deleting the app deletes your plans, streak, gold and room with it.",
  },
  {
    q: "How do I unlock the secret study buddy?",
    a: "Earn gold by focusing (2 gold per focused minute) and look for the locked character in the shop. We won't spoil who it is.",
  },
  {
    q: "How do I report a bug or send feedback?",
    a: (
      <>
        Email us at{" "}
        <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-2">
          {site.email}
        </a>
        . Telling us your iPhone or iPad model and iOS version helps. Enjoying it? A{" "}
        <a href={site.ctaUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">
          rating or review on the App Store
        </a>{" "}
        really helps.
      </>
    ),
  },
];

export default function SupportPage() {
  return (
    <div className="page-glow">
      <div className="mx-auto max-w-3xl px-4 pt-14 pb-20 sm:px-6 md:pt-20">
        <Reveal className="flex flex-col items-start gap-5">
          <div className="flex -space-x-3" aria-hidden>
            {([["sunny", "happy"], ["rio", "idle"], ["coachJim", "proud"], ["mira", "happy"]] as const).map(([id, mood]) => (
              <CrewAvatar key={id} id={id} mood={mood} className="h-14 w-14 border-4 border-page" />
            ))}
          </div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">How can we help?</h1>
          <p className="text-lg text-ink-soft">
            Questions, bugs, ideas, or your buddy said something weird? Email the Yo! Mamma team.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 rounded-[1.75rem] border border-card-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-semibold text-ink-soft">Email</p>
          <p className="font-display mt-1 text-[1.4rem] font-black break-words sm:text-3xl">
            {site.email.split("@")[0]}
            <wbr />@{site.email.split("@")[1]}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Yo! Mamma support")}`}
              className="font-display inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-bold text-on-ink transition-transform hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Send an email
            </a>
            <CopyEmail email={site.email} />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <h2 className="mt-16 text-3xl font-black tracking-tight">Common questions</h2>
        </Reveal>
        <div className="mt-6 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={0.05 * i} y={16}>
              <details className="group rounded-3xl border border-card-border bg-surface p-5 open:bg-cream-card open:ring-1 open:ring-wood/60">
                <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                  {f.q}
                  <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-track transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-3 leading-relaxed text-ink-soft">{f.a}</div>
              </details>
            </Reveal>
          ))}
        </div>

        <p className="mt-12 text-ink-soft">
          Wondering what happens to your data? Read the{" "}
          <Link href="/privacy" className="font-semibold text-ink underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
