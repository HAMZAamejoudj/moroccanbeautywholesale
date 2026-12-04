import type { Metadata } from "next";
import "../globals.css";
import { siteConfig } from "@/lib/siteConfig";
import { SITE_URL } from "@/lib/siteUrl";
import { inter, playfair } from "@/lib/fonts";
import { StructuredData } from "@/components/StructuredData";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

/** Defaults shared by both root layouts. Pages set their own title, description, canonical and hreflang. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Moroccan Beauty Products Wholesale Supplier | Argan Oil",
    template: `%s | ${siteConfig.name}`,
  },
  icons: {
    icon: "/favicon/favicon.ico",
    apple: "/favicon/apple-touch-icon.png",
  },
  manifest: "/favicon/site.webmanifest",
};

/**
 * The full HTML document (fonts, global CSS, Organization JSON-LD, WhatsApp button).
 * Used by app/[lang]/layout.tsx and by app/(default)/layout.tsx, so every route — including "/" —
 * is rendered with the same styled shell. No route renders bare HTML any more.
 */
export function SiteDocument({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <StructuredData lang={lang} />
      </head>
      <body className="font-sans antialiased bg-white text-[#2A211C] selection:bg-[#284B35]/20">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
