"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

export interface HeroSlide {
  image: string;
  headline: string;
  sub: string;
  alt: string;
}

const SLIDE_DURATION_MS = 5500;

export default function HeroSlider({
  slides,
  accentHex,
  phoneDisplay,
  phoneHref,
}: {
  slides: HeroSlide[];
  accentHex: string;
  phoneDisplay: string;
  phoneHref: string;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(id);
  }, [slides.length]);

  const current = slides[active] || slides[0];

  return (
    <section className="relative w-full h-[calc(100vh-5rem)] supports-[height:100dvh]:h-[calc(100dvh-5rem)] min-h-[500px] overflow-hidden bg-slate-900">
      <style>{`
        @keyframes hero-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>

      {slides.map((slide, idx) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === active ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/45 to-slate-950/75" />
        </div>
      ))}

      <div className="relative z-10 h-full max-w-5xl mx-auto px-5 sm:px-6 pt-6 pb-10 flex flex-col items-center justify-center text-center text-white">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] drop-shadow-md max-w-4xl">
          {current.headline}
        </h1>
        <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-slate-100/95 leading-relaxed max-w-2xl drop-shadow">
          {current.sub}
        </p>

        <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={phoneHref}
            style={{ backgroundColor: accentHex }}
            className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-white font-extrabold text-sm sm:text-base shadow-xl hover:brightness-110 transition"
          >
            <Phone className="w-4 h-4" />
            Επικοινωνία: {phoneDisplay}
          </a>
        </div>
      </div>

      {/* Subtle slide indicator dots for manual switching */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((slide, idx) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Προβολή ${idx + 1}: ${slide.headline}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === active
                ? "w-7 bg-white"
                : "w-2 bg-white/45 hover:bg-white/75"
            }`}
          />
        ))}
      </div>

      {/* Subtle transparent auto-progress bar */}
      <div
        className="absolute bottom-0 left-0 right-0 z-20 h-[3px] bg-white/15 pointer-events-none"
        aria-hidden="true"
      >
        <div
          key={active}
          style={{
            transformOrigin: "left center",
            animation: `hero-progress ${SLIDE_DURATION_MS}ms linear forwards`,
            backgroundColor: "rgba(255, 255, 255, 0.55)",
          }}
          className="h-full w-full"
        />
      </div>
    </section>
  );
}
