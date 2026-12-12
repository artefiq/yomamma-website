import Image from "next/image";
import { ctaLabel, ctaShort, site } from "@/site.config";

export function CtaButton({ size = "lg", short = false }: { size?: "sm" | "lg"; short?: boolean }) {
  if (site.ctaKind === "appstore") {
    // Apple's badge, unmodified. Minimum 40px tall onscreen; clear space of a quarter its height.
    const height = size === "lg" ? 56 : 40;
    return (
      <a href={site.ctaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0" style={{ margin: height / 4 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/app-store-badge.svg" alt={ctaLabel} height={height} width={Math.round((height * 119.66407) / 40)} style={{ height }} />
      </a>
    );
  }
  const sizing = size === "lg" ? "px-7 py-4 text-lg" : "px-4 py-2 text-sm";
  return (
    <a
      href={site.ctaUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`font-display inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink font-bold text-on-ink shadow-[0_8px_24px_var(--shadow)] transition-transform hover:-translate-y-0.5 active:translate-y-0 ${sizing}`}
    >
      <svg viewBox="0 0 24 24" width={size === "lg" ? 20 : 16} height={size === "lg" ? 20 : 16} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="6" y="2" width="12" height="20" rx="3" />
        <path d="M12 7v7M9 11l3 3 3-3" />
      </svg>
      {short ? ctaShort : ctaLabel}
    </a>
  );
}

/** Button everywhere; on desktop (fine pointer) a QR code too, since a Mac can't open TestFlight. */
export function CtaWithQr() {
  return (
    <div className="flex flex-wrap items-center gap-3 lg:flex-nowrap">
      <CtaButton />
      {site.ctaKind === "appstore" && <p className="text-sm font-semibold text-ink-soft">Free for iPhone and iPad</p>}
      {/* Hidden in App Store mode until there's an App Store QR (see TODO.md). */}
      {site.ctaKind === "testflight" && (
      <div className="hidden shrink-0 items-center gap-2.5 rounded-2xl border border-card-border bg-surface p-1.5 pr-3 pointer-fine:flex">
        <Image src="/brand/testflight-qr.png" alt="QR code to join the Yo! Mamma beta on TestFlight" width={60} height={60} className="rounded-lg bg-white" />
        <p className="max-w-[8.5rem] text-xs leading-snug text-ink-soft">
          On a computer? Scan with your iPhone{site.ctaKind === "testflight" ? " to join the beta" : ""}.
        </p>
      </div>
      )}
    </div>
  );
}
