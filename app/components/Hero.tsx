import { Clock, Layers, MapPin, PackageCheck } from "lucide-react";
import { HeroCarousel, type HeroControls, type HeroSlide } from "@/components/HeroCarousel";

interface HeroProps {
  dict: {
    h1: string;
    subtitle: string;
    ctaPrice: string;
    ctaWhatsApp: string;
    trustFacts: string[];
    slides: HeroSlide[];
    controls: HeroControls;
  };
  lang: string;
}

const TRUST_ICONS = [PackageCheck, Layers, Clock, MapPin];

/**
 * Homepage hero: three-slide carousel + one shared trust strip.
 * The H1 (primary keyword) and every slide's text are in the server-rendered HTML.
 */
export function Hero({ dict, lang }: HeroProps) {
  return (
    <section className="bg-[#FAF7F2]">
      <div className="mx-auto max-w-[1480px] px-4 pb-10 pt-8 sm:px-8 sm:pt-12 lg:px-12 lg:pb-14 lg:pt-16 xl:px-14 2xl:max-w-[1560px]">
        <HeroCarousel lang={lang} slides={dict.slides} h1={dict.h1} controls={dict.controls} />

        {/* Shared trust strip: verified facts only (50-piece minimum, mixed orders, 24 h reply, manufacturing in Marrakech) */}
        <ul className="mt-10 grid grid-cols-2 gap-y-4 border-t border-[#2A211C]/10 pt-6 lg:mt-14 lg:grid-cols-4 lg:gap-y-0">
          {dict.trustFacts.map((fact, i) => {
            const Icon = TRUST_ICONS[i] ?? PackageCheck;
            return (
              <li
                key={i}
                className={`flex items-center gap-3 px-1 text-[13px] font-medium text-[#2A211C] sm:text-[14px] lg:justify-center lg:px-4 ${
                  i > 0 ? "lg:border-s lg:border-[#2A211C]/10" : ""
                }`}
              >
                <Icon className="h-[18px] w-[18px] shrink-0 text-[#284B35]" strokeWidth={1.6} aria-hidden="true" />
                <span>{fact}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
