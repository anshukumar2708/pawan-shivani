"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Reveal from "@/components/ui/Reveal";
import ScrollLink from "@/components/ui/ScrollLink";
import { TypedText, useTypewriter } from "@/components/ui/Typewriter";
import { INVITATION_OPEN_EVENT } from "@/components/wedding/WelcomeGate";
import { sidePoppers } from "@/lib/confetti";
import type { BannerSlide } from "@/types/wedding";

/**
 * Fired on `window` once, when the guest has seen every photograph since the
 * invitation opened and the last one's hold ends — the cue for auto-scroll.
 */
export const BANNER_COMPLETE_EVENT = "banner:complete";

/** How long each photograph holds before the next one opens over it. */
const SLIDE_MS = 6000;
/** Length of the iris reveal that brings each photograph in. */
const REVEAL_MS = 1600;
/** Horizontal travel, in px, that counts as a swipe on touch screens. */
const SWIPE_PX = 50;
/** Number of `bannerKenBurns*` keyframes in globals.css. */
const CAMERA_MOVES = 4;
/** Wait after the doors start parting, so the title types onto a clear view. */
const TYPE_AFTER_OPEN_MS = 700;

/**
 * One slide's photograph, shown whole on every device - never cropped.
 *
 * The photo is `object-contain`ed, so a landscape picture keeps both faces on a
 * phone too. The space it leaves (above and below on phones, a sliver at the
 * sides on wide screens) is filled by a blurred, darkened copy of the same
 * photo, so the screen never shows bars. The slow camera move runs on that
 * backdrop only: zooming the real photo would crop its edges again.
 *
 * `focus` / `focusMobile` place the whole photo inside the screen - phones lift
 * it a little so the title below sits on the backdrop, not across the couple.
 */
function SlidePhoto({
  slide,
  alt,
  first,
  animation,
}: {
  slide: BannerSlide;
  alt: string;
  first: boolean;
  animation?: string;
}) {
  // Every slide is fetched up front, so a reveal never opens onto a blank
  // frame; the first is also the page's largest paint, so it goes first. Both
  // layers ask for the same size and quality, so they share one download.
  const shared = {
    src: slide.src,
    fill: true,
    sizes: "100vw",
    quality: 90,
    loading: "eager" as const,
    fetchPriority: first ? ("high" as const) : undefined,
  };

  return (
    <>
      <Image
        {...shared}
        alt=""
        aria-hidden="true"
        className="scale-110 object-cover blur-2xl brightness-[0.55] saturate-125"
        style={{ animation }}
      />
      <Image
        {...shared}
        alt={alt}
        className="object-contain [object-position:var(--focus)] portrait:[object-position:var(--focus-mobile)]"
        style={{
          ["--focus" as string]: slide.focus ?? "50% 50%",
          ["--focus-mobile" as string]: slide.focusMobile ?? slide.focus ?? "50% 50%",
        }}
      />
    </>
  );
}

interface PhotoBannerProps {
  slides: BannerSlide[];
  groomName: string;
  brideName: string;
  tagline?: string;
}

/**
 * Full-screen photo banner with the couple's names set over its lower third.
 * The faces sit in the upper-middle of each photo, so the title lives below
 * them on a maroon scrim instead of across them.
 *
 * Slides advance on a timer, by the dots, or by swiping. Each incoming photo
 * opens out of a soft iris over the outgoing one, which keeps its slow camera
 * move running underneath until it is fully covered, so nothing ever jumps.
 * With reduced motion the timer never starts and the animations collapse to
 * instant (see the global reduced-motion rule).
 */
export default function PhotoBanner({
  slides,
  groomName,
  brideName,
  tagline = "Together Forever",
}: PhotoBannerProps) {
  // `previous` stays painted beneath `active` while the reveal plays.
  const [{ active, previous }, setShown] = useState<{ active: number; previous: number | null }>(
    { active: 0, previous: null },
  );
  const touchStartX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  /** Slides shown since the invitation opened; null while the cover is up. */
  const seenRef = useRef<Set<number> | null>(null);
  const completedRef = useRef(false);
  const activeRef = useRef(active);

  // The title types itself in — names, then the tagline — once the doors open.
  const [typing, setTyping] = useState(false);
  const { shown, caretLine } = useTypewriter(
    [groomName, "&", brideName, tagline],
    typing,
    { letterMs: 180, linePauseMs: 400, keepCaret: false },
  );

  // The slideshow already runs behind the welcome cover, so count only what
  // the guest actually sees: from the moment the doors open.
  useEffect(() => {
    let timer: number | undefined;
    const onOpen = () => {
      seenRef.current = new Set([activeRef.current]);
      timer = window.setTimeout(() => setTyping(true), TYPE_AFTER_OPEN_MS);
    };
    window.addEventListener(INVITATION_OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener(INVITATION_OPEN_EVENT, onOpen);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    activeRef.current = active;
    seenRef.current?.add(active);
  }, [active]);

  // A party popper with every new photo. The first photo's burst comes from
  // the page-wide opening celebration, so only later changes fire here — and
  // only while the banner is still mostly on screen, or the running slideshow
  // would keep showering confetti over sections further down.
  useEffect(() => {
    if (previous === null) return;
    const box = sectionRef.current?.getBoundingClientRect();
    if (!box || box.bottom < window.innerHeight * 0.5) return;
    sidePoppers({ count: 90, speed: 18 });
  }, [active, previous]);

  const show = (index: number) =>
    setShown((current) =>
      index === current.active ? current : { active: index, previous: current.active },
    );
  const step = (by: number) => show((active + by + slides.length) % slides.length);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Re-armed on every change, so picking a slide by hand restarts its full hold.
    const timer = window.setTimeout(() => {
      // Every photo has now had its full hold in front of the guest.
      if (!completedRef.current && seenRef.current?.size === slides.length) {
        completedRef.current = true;
        window.dispatchEvent(new Event(BANNER_COMPLETE_EVENT));
      }
      setShown({ active: (active + 1) % slides.length, previous: active });
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, slides.length]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="banner-heading"
      aria-roledescription="carousel"
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null || slides.length < 2) return;
        const travel = event.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(travel) >= SWIPE_PX) step(travel < 0 ? 1 : -1);
      }}
      className="relative isolate flex h-[100svh] min-h-[32rem] w-full items-end justify-center overflow-hidden bg-maroon-900"
    >
      {slides.map((slide, index) => {
        const isActive = index === active;
        const isPrevious = index === previous;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={`absolute inset-0 overflow-hidden ${isActive || isPrevious ? "" : "invisible"
              }`}
            style={{
              zIndex: isActive ? -20 : -21,
              animation: isActive
                ? `bannerReveal ${REVEAL_MS}ms cubic-bezier(0.65, 0, 0.35, 1) both`
                : undefined,
            }}
          >
            <SlidePhoto
              slide={slide}
              alt={isActive ? slide.alt : ""}
              first={index === 0}
              // Same value while active and while being covered, so the move
              // carries on uninterrupted through the next slide's reveal.
              animation={
                isActive || isPrevious
                  ? `bannerKenBurns${index % CAMERA_MOVES} ${SLIDE_MS + REVEAL_MS}ms ease-in-out both`
                  : undefined
              }
            />
          </div>
        );
      })}

      {slides.length > 1 && (
        <div className="absolute top-1/2 right-4 z-10 flex -translate-y-1/2 flex-col items-center gap-2.5 sm:right-6">
          {slides.map((slide, index) => {
            const isActive = index === active;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => show(index)}
                aria-label={`Show photo ${index + 1} of ${slides.length}`}
                aria-current={isActive}
                className={`relative w-1.5 overflow-hidden rounded-full transition-all duration-500 ${isActive
                  ? "h-9 bg-cream-100/35"
                  : "h-1.5 bg-cream-100/50 hover:bg-cream-100/80"
                  }`}
              >
                {/* Fills over the hold, showing how long until the next photo. */}
                {isActive && (
                  <span
                    key={active}
                    aria-hidden="true"
                    className="absolute inset-0 origin-top rounded-full bg-cream-100"
                    style={{ animation: `bannerProgress ${SLIDE_MS}ms linear both` }}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* The scrim carries the title. Maroon rather than black so the shade
          matches the theme and the groom's sherwani. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55%] bg-gradient-to-t from-maroon-900/95 via-maroon-900/45 to-transparent"
      />

      {/* Phones lift the title clear of the fixed music button in the bottom
          corner; wider screens have room beside it. */}
      <div className="w-full px-4 pb-[5.625rem] text-center sm:pb-[clamp(3rem,9svh,5.5rem)] drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]">
        <Reveal variant="up" delay={200}>
          <h1
            id="banner-heading"
            className="flex flex-wrap items-baseline justify-center gap-x-[0.3em] font-display text-[clamp(2.75rem,8vw,6rem)] leading-[1.05] font-semibold text-cream-100"
          >
            <span>
              <TypedText text={groomName} shown={shown[0]} caret={caretLine === 0} />
            </span>
            {/* One gold glyph: it simply appears in its turn. */}
            <span
              className={`gold-text font-script text-[0.8em] font-normal transition-opacity duration-300 ${
                shown[1] ? "opacity-100" : "opacity-0"
              }`}
            >
              &amp;
            </span>
            <span>
              <TypedText text={brideName} shown={shown[2]} caret={caretLine === 2} />
            </span>
          </h1>
        </Reveal>

        <Reveal variant="fade" delay={650}>
          <div className="mt-[clamp(0.75rem,2svh,1.25rem)] flex items-center justify-center gap-3 sm:gap-5">
            <span
              aria-hidden="true"
              className="h-px w-[clamp(2.5rem,10vw,7rem)] bg-gradient-to-r from-transparent to-gold-400"
            />
            <p className="font-serif-alt text-xs tracking-[0.3em] whitespace-nowrap text-marigold-300 uppercase sm:text-sm">
              <TypedText text={tagline} shown={shown[3]} caret={caretLine === 3} />
            </p>
            <span
              aria-hidden="true"
              className="h-px w-[clamp(2.5rem,10vw,7rem)] bg-gradient-to-l from-transparent to-gold-400"
            />
          </div>
        </Reveal>
      </div>

      {/* Bouncing arrow hinting that the invitation continues below. It sits
          where the back-to-top button appears once the guest scrolls. */}
      <ScrollLink
        href="#countdown"
        ariaLabel="Scroll down to see more"
        className="absolute right-4 bottom-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-cream-100 bg-gradient-to-br from-marigold-400 via-gold-400 to-marigold-500 text-maroon-900 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.7)] transition hover:scale-105 hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold-300/60 active:scale-95 sm:right-6 sm:bottom-7 sm:h-14 sm:w-14"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-6 w-6 motion-safe:animate-bounce sm:h-7 sm:w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </ScrollLink>
    </section>
  );
}
