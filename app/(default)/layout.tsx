import { SiteDocument, rootMetadata } from "@/components/SiteDocument";

/**
 * Root layout for un-prefixed entry URLs ("/", and legacy "/about/", "/blog/" …).
 * They render the real English pages (canonical → /en/…), never an intermediate page.
 * Visitors with a saved language preference are redirected server-side (see .htaccess / vercel.json).
 */
export const metadata = rootMetadata;

export default function DefaultLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
