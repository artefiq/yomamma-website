import { Hero } from "@/components/home/Hero";
import { Crew } from "@/components/home/Crew";
import { Warning } from "@/components/home/Warning";
import { Steps } from "@/components/home/Steps";
import { Rewards } from "@/components/home/Rewards";
import { PrivacyStrip } from "@/components/home/PrivacyStrip";
import { Team } from "@/components/home/Team";
import { CtaWithQr } from "@/components/CtaButton";
import { Reveal } from "@/components/motion";

export default function Home() {
  return (
    <>
      <Hero />
      <Crew />
      <Warning />
      <Steps />
      <Rewards />
      <PrivacyStrip />
      <Team />
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal className="flex flex-col items-start gap-6 rounded-[2rem] bg-ink-fixed p-8 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Your buddy&apos;s waiting.</h2>
            <p className="mt-2 text-white/70">Yo! Mamma is in beta on TestFlight right now. Come try it on your iPhone.</p>
          </div>
          <div className="[&_a]:bg-white [&_a]:text-[#013237]">
            <CtaWithQr />
          </div>
        </Reveal>
      </section>
    </>
  );
}
