"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  imageAlt: string;
}

export interface HeroControls {
  region: string;
  slide: string;
  of: string;
  prev: string;
  next: string;
  pause: string;
  play: string;
  goTo: string;
}

/** Responsive WebP variants built by scripts/build-hero-images.mjs (4:3, never upscaled). */
const IMAGES: Record<string, { src: string; srcSet: string }> = {
  wholesale: {
    src: "/images/hero/wholesale-1280.webp",
    srcSet: "/images/hero/wholesale-720.webp 720w, /images/hero/wholesale-1280.webp 1280w",
  },
  "private-label": {
    src: "/images/hero/private-label-1280.webp",
    srcSet: "/images/hero/private-label-720.webp 720w, /images/hero/private-label-1280.webp 1195w",
  },
  hammam: {
    src: "/images/hero/hammam-1280.webp",
    srcSet: "/images/hero/hammam-720.webp 720w, /images/hero/hammam-1280.webp 900w",
  },
};
const SIZES = "(min-width: 1024px) 55vw, 100vw";
const DURATION = 5000; // ms per slide
const SWIPE = 45; // px

/**
 * Homepage hero carousel.
 * - All slides are server-rendered (crawlable); slide 1 is visible without JavaScript.
 * - The active progress bar's CSS animation IS the autoplay timer (perfect sync, pausable).
 * - Pauses on hover/focus, when off-screen, when the tab is hidden, or via the pause button.
 * - prefers-reduced-motion: no autoplay, no movement (instant changes).
 * - Images of slides 2–3 load after the page is idle, so they never compete with slide 1 (LCP).
 */
export function HeroCarousel({
  lang,
  slides,
  h1,
  controls,
}: {
  lang: string;
  slides: HeroSlide[];
  /** Server-rendered page H1 (primary commercial keyword), shown as slide 1's eyebrow. */
  h1: string;
  controls: HeroControls;
}) {
  const rtl = lang === "ar";
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0); // restarts the progress animation after manual navigation
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [focusIn, setFocusIn] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [loadRest, setLoadRest] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);

  const paused = !playing || hover || focusIn || !inView || !tabVisible;

  const go = useCallback(
    (i: number) => {
      setIndex(((i % n) + n) % n);
      setCycle((c) => c + 1);
    },
    [n],
  );
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setPlaying(false);
    };
    apply();
    mq.addEventListener("change", apply);

    const onVis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);

    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    if (root.current) io.observe(root.current);

    // Load the other slide images once the browser is idle (never during the first paint).
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const t = w.requestIdleCallback ? w.requestIdleCallback(() => setLoadRest(true)) : window.setTimeout(() => setLoadRest(true), 1200);

    return () => {
      mq.removeEventListener("change", apply);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
      if (!w.requestIdleCallback) window.clearTimeout(t as number);
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const forward = (e.key === "ArrowRight") !== rtl;
    if (forward) next();
    else prev();
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < SWIPE) return;
    const forward = dx < 0 !== rtl; // swipe left = next (LTR), swipe right = next (RTL)
    if (forward) next();
    else prev();
  };

  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const motion = reduced ? "duration-0" : "duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]";
  const href = (h: string) => `/${lang}${h}`;

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label={controls.region}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      // Keyboard focus pauses autoplay (WCAG 2.2.2); a mouse click on an arrow only restarts the timer.
      onFocusCapture={(e) => {
        if ((e.target as HTMLElement).matches?.(":focus-visible")) setFocusIn(true);
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusIn(false);
      }}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-14 xl:gap-20">
        {/* Text column: all slides stacked in one grid cell → stable height, no layout shift */}
        <div className="order-2 lg:order-1">
          <div className="grid" aria-live={paused ? "polite" : "off"}>
            {slides.map((s, i) => {
              const active = i === index;
              const item = (delay: number) =>
                `transition-[opacity,transform] ${motion} ${
                  active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 motion-reduce:translate-y-0"
                }`;
              const delayStyle = (ms: number) => ({ transitionDelay: active && !reduced ? `${ms}ms` : "0ms" });
              return (
                <div
                  key={s.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${controls.slide} ${i + 1} ${controls.of} ${n}`}
                  aria-hidden={!active}
                  inert={!active}
                  className={`[grid-area:1/1] ${active ? "z-10" : "pointer-events-none z-0"}`}
                >
                  {i === 0 ? (
                    <h1 className={`text-[12px] font-semibold uppercase tracking-[0.16em] text-brand-green ${item(0)}`} style={delayStyle(0)}>
                      {h1}
                    </h1>
                  ) : (
                    <p className={`text-[12px] font-semibold uppercase tracking-[0.16em] text-brand-green ${item(0)}`} style={delayStyle(0)}>
                      {s.eyebrow}
                    </p>
                  )}
                  <h2
                    className={`mt-4 max-w-[17ch] font-serif text-[32px] font-bold leading-[1.1] tracking-tight text-[#2A211C] sm:text-[40px] lg:text-[44px] xl:text-[52px] ${item(80)}`}
                    style={delayStyle(80)}
                  >
                    {s.headline}
                  </h2>
                  <p className={`mt-5 max-w-[46ch] text-[16px] leading-relaxed text-[#5E534B] sm:text-[17px] ${item(160)}`} style={delayStyle(160)}>
                    {s.description}
                  </p>
                  <div className={`mt-8 flex flex-col gap-3 sm:flex-row ${item(240)}`} style={delayStyle(240)}>
                    <Link
                      href={href(s.primary.href)}
                      className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#284B35] px-7 text-[15px] font-medium text-white transition-colors hover:bg-[#1E3827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#284B35]"
                    >
                      {s.primary.label}
                      <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={href(s.secondary.href)}
                      className="inline-flex h-12 items-center justify-center rounded-lg border border-[#2A211C]/20 bg-white px-7 text-[15px] font-medium text-[#2A211C] transition-colors hover:border-[#2A211C]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#284B35]"
                    >
                      {s.secondary.label}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label={controls.prev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A211C]/15 text-[#2A211C] transition-colors hover:border-[#284B35] hover:text-[#284B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#284B35]"
              >
                <PrevIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={controls.next}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A211C]/15 text-[#2A211C] transition-colors hover:border-[#284B35] hover:text-[#284B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#284B35]"
              >
                <NextIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${controls.goTo} ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className="group flex h-8 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#284B35]"
                >
                  <span className="relative block h-[3px] w-10 overflow-hidden rounded-full bg-[#2A211C]/12 sm:w-12">
                    {i < index && <span className="absolute inset-0 bg-[#284B35]/70" />}
                    {i === index && (
                      <span
                        key={`${index}-${cycle}`}
                        className="absolute inset-0 origin-left bg-[#284B35] rtl:origin-right"
                        style={
                          reduced || !playing
                            ? { transform: "scaleX(1)" }
                            : {
                                animation: `hero-progress ${DURATION}ms linear forwards`,
                                animationPlayState: paused ? "paused" : "running",
                              }
                        }
                        onAnimationEnd={next}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? controls.pause : controls.play}
              className="ms-auto flex h-10 w-10 items-center justify-center rounded-full text-[#5E534B] transition-colors hover:text-[#284B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#284B35] lg:ms-0"
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Image column: fixed 4:3 frame, images cross-fade */}
        <div className="order-1 lg:order-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#EFE8DE]">
            {slides.map((s, i) => {
              const active = i === index;
              const img = IMAGES[s.id] ?? IMAGES.wholesale;
              if (i > 0 && !loadRest && !active) return null;
              return (
                // eslint-disable-next-line @next/next/no-img-element -- static export: hand-built srcset variants
                <img
                  key={s.id}
                  src={img.src}
                  srcSet={img.srcSet}
                  sizes={SIZES}
                  alt={active ? s.imageAlt : ""}
                  aria-hidden={!active}
                  width={1280}
                  height={960}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "low"}
                  decoding={i === 0 ? "sync" : "async"}
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] ${motion} ${
                    active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0 motion-reduce:scale-100"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
