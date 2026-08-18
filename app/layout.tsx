import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

export const metadata: Metadata = {
  metadataBase: new URL("https://cynthia-rotenberger.nickseedorf.chatgpt.site"),
  title: {
    default: "Cynthia Rotenberger | Standing in the Gap",
    template: "%s | Cynthia Rotenberger",
  },
  description:
    "The testimony, music and prayer ministry of Cynthia Rotenberger — held by love, restored in truth and sent back to love.",
  keywords: [
    "Cynthia Rotenberger",
    "Bride of Christ Standing in the Gap Ministries",
    "Christian testimony",
    "prayer ministry",
    "Christian music",
  ],
  openGraph: {
    title: "Cynthia Rotenberger | Standing in the Gap",
    description:
      "A testimony of being held by love, restored in truth and sent back to love.",
    type: "website",
    images: [
      {
        url: "/images/cynthia-hero.webp",
        width: 1672,
        height: 941,
        alt: "Symbolic artwork of a golden thread crossing darkness into dawn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cynthia Rotenberger | Standing in the Gap",
    description:
      "A testimony of being held by love, restored in truth and sent back to love.",
    images: ["/images/cynthia-hero.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
