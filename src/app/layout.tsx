import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { SITE_URL } from "@/lib/utils";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Medicare Hospital Mpigi", template: "%s | Medicare Hospital Mpigi" },
  description: "Medicare Hospital Mpigi: outpatient care, surgery, dental, laboratory and imaging services in Mpigi, Uganda.",
  openGraph: { siteName: "Medicare Hospital Mpigi", type: "website", locale: "en_UG", images: [{ url: "/images/hero-walkway.jpg", width: 2200, height: 1650, alt: "A covered walkway at Medicare Hospital Mpigi" }] },
};

export const viewport: Viewport = { themeColor: "#2D3292" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <noscript><style>{".reveal-init{opacity:1!important;transform:none!important}"}</style></noscript>
        {children}
      </body>
    </html>
  );
}
