import { Hero } from "@/components/home/Hero";
import { Why } from "@/components/home/Why";
import { Crew } from "@/components/home/Crew";
import { Warning } from "@/components/home/Warning";
import { Texts } from "@/components/home/Texts";
import { Steps } from "@/components/home/Steps";
import { Rewards } from "@/components/home/Rewards";
import { PrivacyStrip } from "@/components/home/PrivacyStrip";
import { Team } from "@/components/home/Team";
import { CtaWithQr } from "@/components/CtaButton";
import { Reveal } from "@/components/motion";
import { CrewAvatar } from "@/components/CrewAvatar";

export default function Home() {
  return (
    <>
      <Hero />
      <Why />
      <Crew />
      <Warning />
      <Texts />
      <Steps />
      <Rewards />
      <PrivacyStrip />
      <Team />
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink-fixed p-8 text-white sm:p-12">
          <div aria-hidden className="mb-6 flex -space-x-3">
            {([["sunny", "happy"], ["rio", "happy"], ["coachJim", "proud"], ["mira", "happy"]] as const).map(([id, mood]) => (
              <CrewAvatar key={id} id={id} mood={mood} className="h-14 w-14 border-4 border-[#013237]" />
            ))}
          </div>
          <h2 className="max-w-3xl text-3xl leading-tight font-black tracking-tight sm:text-5xl">
            Everyone needs someone in their corner.
            <span className="block text-gold">Yo! Mamma makes sure you always have one.</span>
          </h2>
          <p className="mt-4 text-white/70">Yo! Mamma is in beta on TestFlight right now. Come try it on your iPhone.</p>
          <div className="mt-8 [&_a]:bg-white [&_a]:text-[#013237]">
            <CtaWithQr />
          </div>
        </Reveal>
      </section>
    </>
  );
}
