// Everything that changes when a detail changes lives here.
// See TODO.md for the values still to confirm.

export type TeamMember = {
  /** What the team calls them; the card heading. */
  name: string;
  /** Shown under the heading, in the footer, and in page metadata. */
  fullName: string;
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
  /** Where the download button goes. `ctaKind` "testflight" swaps the badge for a TestFlight button. */
  ctaUrl: "https://apps.apple.com/app/id6835297967",
  ctaKind: "appstore" as "testflight" | "appstore",
  privacyEffectiveDate: "12 December 2026",
  copyrightYear: 2026,
  /** Leave empty to hide the team section on the home page. Links are optional: icons only show when set. */
  team: [
    {
      name: "Aline",
      fullName: "Agatha Paskaline",
      role: "Design lead",
      blurb: "Designer, and managed the design team",
      avatar: "/team/aline.png",
      room: "artStudio",
      linkedin: "https://www.linkedin.com/in/agatha-paskaline/",
    },
    {
      name: "Adi",
      fullName: "Adi Artha Wibawa",
      role: "UI/UX designer",
      blurb: "User interface and experience",
      avatar: "/team/adi.png",
      room: "coffeeShop",
      linkedin: "https://www.linkedin.com/in/adi-artha-wibawa/",
    },
    {
      name: "Ryan",
      fullName: "Ida Bagus Putu Ryan Paramasatya Putra",
      role: "Art and code",
      blurb: "Illustrations, graphics and code",
      avatar: "/team/ryan.png",
      room: "computerLab",
      linkedin: "https://www.linkedin.com/in/ida-bagus-putu-ryan-paramasatya-putra-414913250/",
      github: "https://github.com/GustuRyan",
    },
    {
      name: "Taufiq",
      fullName: "Ahmad Taufiq Hidayat",
      role: "Sound and code",
      blurb: "Sound engineering and development",
      avatar: "/team/taufiq.png",
      room: "musicRoom",
      linkedin: "https://www.linkedin.com/in/ataufiqh/",
      github: "https://github.com/artefiq",
    },
    {
      name: "Brandon",
      fullName: "Brandon M. Jones",
      role: "PM and lead dev",
      blurb: "Project management and the app",
      avatar: "/team/brandon.png",
      room: "office",
      linkedin: "https://www.linkedin.com/in/letsgobjones/",
      github: "https://github.com/letsgobjones",
    },
  ] as TeamMember[],
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
};

export const ctaLabel =
  site.ctaKind === "testflight" ? "Join the beta on TestFlight" : "Download on the App Store";
export const ctaShort = site.ctaKind === "testflight" ? "TestFlight" : "App Store";
