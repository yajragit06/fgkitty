"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type Labels = { prev: string; next: string; goTo: string; pause: string; play: string; slide: string; of: string };

/**
 * Accessible, dependency-free carousel.
 * - Autoplays (pauses on hover/focus, when the tab is hidden, and for prefers-reduced-motion)
 * - Arrow buttons, dots, keyboard (← →) and touch swipe
 * - Slides are server-rendered children; inactive slides are `inert` so they can't be tabbed into.
 */
export function Carousel({
  children,
  labels,
  interval = 6000,
  label,
}: {
  children: ReactNode;
  labels: Labels;
  interval?: number;
  label: string;
}) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [height, setHeight] = useState<number | undefined>(undefined);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || hovered || reduced || count < 2) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, interval);
    return () => window.clearInterval(id);
  }, [playing, hovered, reduced, count, interval]);

  // Track the active slide's height so shorter slides don't leave empty space.
  useEffect(() => {
    const el = slideRefs.current[index];
    if (!el) return;
    const update = () => setHeight(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [index]);

  if (count === 0) return null;

  const arrow =
    "absolute top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-line bg-white/90 p-2.5 text-ink shadow-md backdrop-blur transition hover:bg-brand-50 hover:text-brand-600 md:flex";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovered(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      data-testid="hero-carousel"
    >
      <div
        className={`overflow-hidden ${reduced ? "" : "transition-[height] duration-500"}`}
        style={height ? { height } : undefined}
      >
        <div
          className={`flex items-start ${reduced ? "" : "transition-transform duration-700 ease-[cubic-bezier(.22,.8,.25,1)]"}`}
          style={{ transform: `translateX(-${index * 100}%)` }}
          aria-live={playing && !hovered ? "off" : "polite"}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              role="group"
              aria-roledescription={labels.slide}
              aria-label={`${i + 1} ${labels.of} ${count}`}
              aria-hidden={i !== index}
              inert={i !== index}
              className="w-full shrink-0"
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <>
          <button type="button" className={`${arrow} left-2 lg:left-4`} onClick={() => go(index - 1)} aria-label={labels.prev}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" className={`${arrow} right-2 lg:right-4`} onClick={() => go(index + 1)} aria-label={labels.next}>
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="mt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? labels.pause : labels.play}
              className="rounded-full p-1.5 text-muted transition hover:bg-sand hover:text-ink"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${labels.goTo} ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? "w-8 bg-brand-500" : "w-2.5 bg-brand-200 hover:bg-brand-300"
                  }`}
                  data-testid="carousel-dot"
                />
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
