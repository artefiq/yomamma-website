import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  robots: { index: false },
};

// /contact moved to /support. Vercel redirects it (vercel.json); this page covers static hosts.
export default function ContactRedirect() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <meta httpEquiv="refresh" content="0; url=/support" />
      <p className="text-lg">
        Contact details are on the <Link href="/support" className="font-bold underline">Support page</Link>.
      </p>
    </div>
  );
}
