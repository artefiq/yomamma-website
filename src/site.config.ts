// Everything that changes when a detail changes lives here.
// See TODO.md for the values still to confirm.

export type TeamMember = { name: string; role: string };

export const site = {
  appName: "Yo! Mamma",
  /** The seller name on the App Store. Must match App Store Connect exactly. */
  publisher: "Brandon Jones",
  email: "yomamma.app@gmail.com",
  /** Public URL of this site, used for social previews. Change when the custom domain is live. */
  url: "https://yomamma-website.vercel.app",
  /** Swap for the App Store link at launch (and set `ctaKind` to "appstore"). */
  ctaUrl: "https://testflight.apple.com/join/86RGbYaa",
  ctaKind: "testflight" as "testflight" | "appstore",
  privacyEffectiveDate: "29 November 2026",
  copyrightYear: 2026,
  /** Leave empty to hide the team section on the home page. */
  team: [] as TeamMember[],
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
};

export const ctaLabel =
  site.ctaKind === "testflight" ? "Join the beta on TestFlight" : "Download on the App Store";
export const ctaShort = site.ctaKind === "testflight" ? "TestFlight" : "App Store";
