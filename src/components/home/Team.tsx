import { site } from "@/site.config";
import { Reveal } from "../motion";

/** Hidden until names are added to `team` in site.config.ts. */
export function Team() {
  if (site.team.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <Reveal>
        <p className="font-display text-sm font-black tracking-widest text-ember uppercase">The team</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">The humans behind the buddies</h2>
      </Reveal>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {site.team.map((m, i) => (
          <Reveal key={m.name} delay={i * 0.06}>
            <li className="rounded-3xl border border-card-border bg-surface p-5">
              <p className="font-display text-lg font-black">{m.name}</p>
              <p className="text-ink-soft">{m.role}</p>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
