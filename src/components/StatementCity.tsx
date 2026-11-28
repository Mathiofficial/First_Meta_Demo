"use client";
import { useEffect, useRef, useState } from "react";

const PHRASES = [
  {
    text: "Upload a floor plan.",
    color: "white",
    threshold: 0,
  },
  {
    text: "Forma reads every room, every wall, every opening.",
    color: "white",
    threshold: 0.2,
  },
  {
    text: "AI furnishes and lights the whole home.",
    color: "#ffc247",
    threshold: 0.42,
  },
  {
    text: "You walk through it.",
    color: "#ffc247",
    threshold: 0.64,
  },
];

const STEPS = [
  { n: "01", label: "Upload", text: "Any floor-plan image or PDF." },
  { n: "02", label: "Generate", text: "Forma designs every room in minutes." },
  { n: "03", label: "Walk", text: "Explore the furnished 3D home." },
];

const STATS = [
  { dt: "Input", dd: "Any floor plan" },
  { dt: "Time", dd: "~ 5 min" },
  { dt: "Floors", dd: "Up to 4" },
  { dt: "Export", dd: "GLTF · OBJ · MP4" },
  { dt: "Price", dd: "Free to start" },
];

export function StatementCity() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const pct = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight))
      );
      setScrollPct(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const stepIndex =
    scrollPct < 0.34 ? 0 : scrollPct < 0.66 ? 1 : 2;

  const phraseOpacity = (threshold: number) =>
    Math.min(1, Math.max(0.15, (scrollPct - threshold) / 0.1));

  return (
    <section ref={containerRef} className="relative" style={{ height: "300svh" }}>
      {/* Sticky inner */}
      <div
        className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-black"
      >
        {/* Section label */}
        <div className="site-frame flex-1 flex flex-col justify-center">
          <div className="mb-2 text-xs text-white/30 tracking-widest uppercase">
            (00) What it does
          </div>

          {/* Big statement text */}
          <p
            className="font-heading max-w-[820px] font-semibold leading-[1.1]"
            style={{ fontSize: "clamp(32px, 5.5vw, 80px)" }}
          >
            {PHRASES.map((ph, i) => (
              <span
                key={i}
                style={{
                  color: ph.color,
                  opacity: phraseOpacity(ph.threshold),
                  transition: "opacity 0.6s ease",
                  display: "inline",
                }}
              >
                {ph.text}{" "}
              </span>
            ))}
          </p>

          {/* Bottom steps */}
          <div
            className="mt-auto"
            style={{
              opacity: scrollPct > 0.14 ? 1 : 0,
              transition: "opacity 0.5s ease",
            }}
          >
            <div className="grid grid-cols-3 border-t border-white/[0.12] mt-10">
              {STEPS.map((s, i) => (
                <div
                  key={s.n}
                  className={[
                    "py-5 pr-6",
                    i > 0 ? "border-l border-white/[0.12] pl-6" : "",
                    i === stepIndex ? "opacity-100" : "opacity-30",
                    "transition-opacity duration-500",
                  ].join(" ")}
                >
                  <div className="mb-1 text-xs text-white/40">{s.n} — {s.label}</div>
                  <div className="text-sm text-white">{s.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip (after sticky) */}
      <div className="bg-black border-y border-white/[0.12]">
        <div className="site-frame">
          <dl className="grid grid-cols-2 gap-0 sm:grid-cols-5">
            {STATS.map((s, i) => (
              <div
                key={s.dt}
                className={[
                  "py-6 pr-6",
                  i > 0 ? "border-l border-white/[0.12] pl-6" : "",
                ].join(" ")}
              >
                <dt className="mb-1 text-xs text-white/30">{s.dt}</dt>
                <dd className="text-sm font-medium text-white">{s.dd}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
