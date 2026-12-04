import { SiteDocument, rootMetadata } from "@/components/SiteDocument";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fr" }, { lang: "ar" }];
}

export const dynamicParams = false;

export const metadata = rootMetadata;

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  return <SiteDocument lang={lang}>{children}</SiteDocument>;
}
