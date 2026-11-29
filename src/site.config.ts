// Everything that changes when a detail changes lives here.
// See TODO.md for the values still to confirm.

export type TeamMember = {
  name: string;
  role: string;
  blurb: string;
  /** Path in /public. */
  avatar: string;
  /** App shop room shown behind the portrait (`public/rooms/bg_<room>.svg`). */
  room: string;
  linkedin?: string;
  github?: string;
};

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
  /** Leave empty to hide the team section on the home page. Links are optional: icons only show when set. */
  team: [
    { name: "Aline", role: "Design lead", blurb: "Designer, and managed the design team", avatar: "/team/aline.png", room: "artStudio" },
    { name: "Adi", role: "UI/UX designer", blurb: "User interface and experience", avatar: "/team/adi.png", room: "coffeeShop" },
    { name: "Ryan", role: "Art and code", blurb: "Illustrations, graphics and code", avatar: "/team/ryan.png", room: "computerLab" },
    {
      name: "Taufiq",
      role: "Sound and code",
      blurb: "Sound engineering and development",
      avatar: "/team/taufiq.png",
      room: "musicRoom",
      linkedin: "https://www.linkedin.com/in/ataufiqh/",
      github: "https://github.com/artefiq",
    },
    { name: "Brandon", role: "PM and lead dev", blurb: "Project management and the app", avatar: "/team/brandon.png", room: "office" },
  ] as TeamMember[],
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
};

export const ctaLabel =
  site.ctaKind === "testflight" ? "Join the beta on TestFlight" : "Download on the App Store";
export const ctaShort = site.ctaKind === "testflight" ? "TestFlight" : "App Store";
