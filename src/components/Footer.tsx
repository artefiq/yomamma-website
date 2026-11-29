import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";

export function Footer() {
  return (
    <footer className="border-t border-card-border/60 bg-page">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/brand/app-icon.png" alt="" width={44} height={44} className="rounded-[11px]" />
          <div>
            <p className="font-display text-lg font-black">Yo! Mamma</p>
            <p className="text-sm text-ink-soft">Made by the Yo! Mamma team</p>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:flex sm:gap-6">
          <Link href="/support" className="font-semibold hover:underline">Support</Link>
          <Link href="/privacy" className="font-semibold hover:underline">Privacy Policy</Link>
          <a href={site.appleEulaUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
            Terms of Use (Apple EULA)
          </a>
          <a href={`mailto:${site.email}`} className="font-semibold break-all hover:underline">{site.email}</a>
        </nav>
      </div>
      {site.team.length > 0 && (
        <div className="mx-auto max-w-6xl px-4 pb-4 text-sm text-ink-soft sm:px-6">
          <span className="font-semibold text-ink">Built by </span>
          {site.team.map((m, i) => (
            <span key={m.name}>
              {m.linkedin || m.github ? (
                <a href={m.linkedin ?? m.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
                  {m.fullName}
                </a>
              ) : (
                m.fullName
              )}
              {i < site.team.length - 2 ? ", " : i === site.team.length - 2 ? " and " : "."}
            </span>
          ))}
        </div>
      )}
      <div className="mx-auto max-w-6xl px-4 pb-8 text-xs text-ink-soft sm:px-6">
        © {site.copyrightYear} {site.publisher}. Apple, iPhone and TestFlight are trademarks of Apple Inc.
      </div>
    </footer>
  );
}
