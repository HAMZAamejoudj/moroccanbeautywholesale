import Page, { generateMetadata as localizedMetadata } from "@/[lang]/private-label/page";

// English content served at the un-prefixed URL; canonical and hreflang point to /en/… (set by the localized page).
const params = Promise.resolve({ lang: "en" as const });

export const generateMetadata = () => localizedMetadata({ params });

export default function DefaultEnglishPage() {
  return <Page params={params} />;
}
