import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { site } from "@/site.config";
import "./globals.css";

// A rounded fallback for devices without SF Pro Rounded. Self-hosted at build time,
// so visitors' browsers never contact Google.
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], weight: ["400", "600", "700", "800", "900"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Yo! Mamma: your study buddy that catches you on your phone",
    template: "%s · Yo! Mamma",
  },
  description:
    "Pick a study buddy, plan your day, and focus. They watch your eyes through the front camera, warn you when you look at your phone, and cheer when you finish. Free for iPhone and iPad.",
  openGraph: {
    title: "Yo! Mamma",
    description: "Pick your study buddy. They'll catch you on your phone.",
    type: "website",
    siteName: "Yo! Mamma",
  },
  twitter: { card: "summary_large_image" },
  authors: site.team.map((m) => ({ name: m.fullName, url: m.linkedin ?? m.github })),
  creator: "The Yo! Mamma team",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EFF6E8" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1F1D" },
  ],
};

// Applies the saved theme before the first paint, so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
