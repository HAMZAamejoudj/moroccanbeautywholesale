import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ImageIcon } from "lucide-react";
import type { EntryMeta } from "@/lib/content";

const Arrow = ({ lang, className = "h-3.5 w-3.5" }: { lang: string; className?: string }) => {
  const A = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <A
      className={`${className} transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5`}
      aria-hidden="true"
    />
  );
};

/**
 * Product / guide card. The whole card is one link; every card has the same square image area,
 * a two-line title slot and a two-line description, so rows stay aligned in any grid.
 * Without an authentic business photo it shows a neutral placeholder (never a stock or competitor image).
 */
export function EntryCard({
  entry,
  lang,
  href,
  cta,
  badge,
  placeholderLabel,
  as: H = "h3",
  priority = false,
}: {
  entry: EntryMeta;
  lang: string;
  href: string;
  cta: string;
  badge?: string;
  placeholderLabel?: string;
  as?: "h2" | "h3";
  priority?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EDE6DB] bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#D9CDBC] hover:shadow-[0_8px_24px_-12px_rgba(42,33,28,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
    >
      <div className="relative aspect-square overflow-hidden bg-[#F6F2EC]">
        {entry.image ? (
          <Image
            src={entry.image}
            alt={entry.imageAlt}
            width={600}
            height={600}
            priority={priority}
            sizes="(min-width: 1280px) 290px, (min-width: 768px) 33vw, 50vw"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#B9AC9A]" aria-hidden="true">
            <ImageIcon className="h-7 w-7" strokeWidth={1.25} />
            {placeholderLabel && <span className="text-[11px] font-medium tracking-wide">{placeholderLabel}</span>}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        {badge && (
          <span className="mb-1.5 line-clamp-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-green/80 sm:text-[11px]">
            {badge}
          </span>
        )}
        <H className="line-clamp-2 min-h-[2.5em] font-serif text-[15px] font-bold leading-[1.25] text-deep-brown sm:text-[18px]">
          {entry.name}
        </H>
        {entry.summary && (
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-warm-secondary sm:text-[14px]">{entry.summary}</p>
        )}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13px] font-semibold text-brand-green sm:pt-4 sm:text-sm">
          {cta}
          <Arrow lang={lang} />
        </span>
      </div>
    </Link>
  );
}

/** Compact text link card (used for related guides in sidebars). */
export function LinkCard({ href, title, lang, kicker }: { href: string; title: string; lang: string; kicker?: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-3 rounded-xl border border-hairline bg-white px-4 py-3 transition-colors hover:border-brand-green/40 hover:bg-sand-light"
    >
      <span className="min-w-0">
        {kicker && <span className="block text-[11px] font-semibold uppercase tracking-wider text-warm-secondary">{kicker}</span>}
        <span className="block text-[15px] font-medium leading-snug text-deep-brown">{title}</span>
      </span>
      <Arrow lang={lang} className="h-4 w-4 shrink-0" />
    </Link>
  );
}
