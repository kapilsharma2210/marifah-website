"use client";

// Swipeable team slider used on the homepage and the About page.
// People come from lib/about-data.ts (about.team).

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TeamMember } from "@/lib/about-data";

type Variant = "home" | "about";

// How wide each card is, so the next card "peeks" in and invites a swipe.
const CARD_WIDTH: Record<Variant, string> = {
  home: "basis-[72%] sm:basis-[42%] lg:basis-[calc((100%-3rem)/3)]",
  about: "basis-[72%] sm:basis-[calc((100%-1.25rem)/2)]",
};

export function TeamSlider({
  members,
  variant = "home",
  linkTo,
  autoPlayMs = 4500,
}: {
  members: TeamMember[];
  variant?: Variant;
  linkTo?: string;
  autoPlayMs?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const paused = useRef(false);

  const cards = () => Array.from(trackRef.current?.children ?? []) as HTMLElement[];

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const items = cards();
    const left = el.scrollLeft;
    let best = 0;
    let bestDist = Infinity;
    items.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - items[0].offsetLeft - left);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    setActive(best);
    setAtStart(left <= 4);
    setAtEnd(left + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    const items = cards();
    if (!el || !items.length) return;
    const idx = Math.max(0, Math.min(i, items.length - 1));
    el.scrollTo({ left: items[idx].offsetLeft - items[0].offsetLeft, behavior: "smooth" });
  }, []);

  const step = (dir: 1 | -1) => {
    if (dir === 1 && atEnd) return goTo(0);
    goTo(active + dir);
  };

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [update]);

  // Gentle auto-slide; pauses while the visitor hovers or touches it, and is off for reduced-motion users.
  useEffect(() => {
    if (!autoPlayMs || members.length < 2) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (paused.current || document.hidden) return;
      const el = trackRef.current;
      if (!el) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) goTo(0);
      else goTo(active + 1);
    }, autoPlayMs);
    return () => clearInterval(t);
  }, [active, autoPlayMs, goTo, members.length]);

  if (!members.length) return null;

  const arrow =
    "hidden sm:flex absolute top-[40%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card border border-primary/20 shadow-md items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-0 disabled:pointer-events-none";

  return (
    <div
      className="relative"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
      onTouchEnd={() => setTimeout(() => (paused.current = false), 6000)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Our team"
    >
      <button type="button" aria-label="Previous" onClick={() => step(-1)} disabled={atStart} className={`${arrow} -left-3 lg:-left-5`}>
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button type="button" aria-label="Next" onClick={() => step(1)} className={`${arrow} -right-3 lg:-right-5`}>
        <ChevronRight className="w-5 h-5" />
      </button>

      <div
        ref={trackRef}
        className="flex gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {members.map((m, i) => {
          const inner = (
            <>
              <div className="aspect-[4/5] bg-[#F8F5EE] overflow-hidden">
                {m.photo ? (
                  <img
                    src={m.photo}
                    alt={`${m.name}, ${m.role} at Marifah Tax Advisory`}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full bg-primary text-primary-foreground flex items-center justify-center text-3xl font-bold">
                    {m.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                  </div>
                )}
              </div>
              <div className={`p-4 sm:p-5 ${variant === "home" ? "text-center" : ""}`}>
                <h3 className="text-foreground font-semibold text-base sm:text-lg">{m.name}</h3>
                <p className="text-gold text-sm font-medium">{m.role}</p>
                {m.credentials && m.credentials.length > 0 && (
                  <div className={`flex flex-wrap gap-1.5 mt-3 ${variant === "home" ? "justify-center" : ""}`}>
                    {m.credentials.map((c) => (
                      <span key={c} className="text-[11px] font-semibold text-gold bg-gold/10 border border-gold/25 px-2 py-0.5 rounded-full">{c}</span>
                    ))}
                  </div>
                )}
                {m.bio && <p className="text-sm leading-6 text-muted-foreground mt-3">{m.bio}</p>}
              </div>
            </>
          );
          const cls = `group shrink-0 snap-start ${CARD_WIDTH[variant]} rounded-2xl overflow-hidden border border-primary/15 bg-card hover:border-primary/40 hover:shadow-lg transition-all`;
          return linkTo ? (
            <a key={m.name} href={linkTo} className={cls} aria-label={`${m.name}, ${m.role}`} aria-roledescription="slide">{inner}</a>
          ) : (
            <div key={m.name} className={cls} aria-roledescription="slide" aria-label={`${i + 1} of ${members.length}`}>{inner}</div>
          );
        })}
      </div>

      {members.length > 1 && (
        <div className="flex justify-center gap-2 mt-5">
          {members.map((m, i) => (
            <button
              key={m.name}
              type="button"
              aria-label={`Show ${m.name}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-primary" : "w-2 bg-primary/25 hover:bg-primary/50"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
