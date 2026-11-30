"use client";

import { useEffect, useRef, useState } from "react";
import { House, LockKeyhole } from "lucide-react";
import { BuildingApproachScene } from "./BuildingApproachScene";

const CARD_SPLIT_END = 0.15;

export function CompanyHighlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollRange = section.offsetHeight - window.innerHeight;
      const nextProgress =
        scrollRange > 0
          ? Math.min(1, Math.max(0, -rect.top / scrollRange))
          : 0;
      const sectionIsPinned =
        rect.top <= 0 && rect.bottom >= window.innerHeight;

      setProgress((current) =>
        Math.abs(current - nextProgress) < 0.001 ? current : nextProgress
      );
      setActive((current) =>
        current === sectionIsPinned ? current : sectionIsPinned
      );
    };

    const requestProgressUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", requestProgressUpdate, { passive: true });
    window.addEventListener("resize", requestProgressUpdate);
    requestProgressUpdate();

    return () => {
      window.removeEventListener("scroll", requestProgressUpdate);
      window.removeEventListener("resize", requestProgressUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  const splitProgress = Math.min(1, progress / CARD_SPLIT_END);
  const journeyProgress =
    progress <= CARD_SPLIT_END
      ? 0
      : (progress - CARD_SPLIT_END) / (1 - CARD_SPLIT_END);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="company-highlights-title"
      className="relative h-[700svh] overflow-x-clip bg-[#070605]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <BuildingApproachScene progress={journeyProgress} active={active} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-white"
          style={{ opacity: 1 - splitProgress }}
        />

        <div className="pointer-events-none absolute inset-x-0 top-[7vh] z-10 mx-auto w-full max-w-[1110px] px-6 md:top-[11vh]">
          <div className="grid gap-3 md:gap-6 md:grid-cols-2">
            <article
              className="relative min-h-[145px] rounded-lg bg-[#e5f4e0] p-5 text-[#103f34] md:min-h-[275px] md:p-10"
              style={{
                transform: `translateX(${-splitProgress * 140}vw)`,
                opacity: 1 - splitProgress,
              }}
            >
              <p className="max-w-[220px] text-base leading-relaxed">
                Successful Property
                <br />
                Transactions Completed
              </p>
              <House
                aria-hidden="true"
                className="absolute right-6 top-6 md:right-10 md:top-10"
                size={24}
                fill="currentColor"
                strokeWidth={1.5}
              />
              <p
                aria-label="1.263 plus"
                className="absolute bottom-5 right-5 flex items-start font-medium leading-none text-[clamp(48px,13vw,68px)] md:bottom-8 md:right-10 md:text-[clamp(68px,8vw,100px)]"
              >
                1.263<sup className="mt-1 text-[0.4em]">+</sup>
              </p>
            </article>

            <article
              className="relative min-h-[145px] rounded-lg bg-[#104c3c] p-5 text-white md:min-h-[275px] md:p-10"
              style={{
                transform: `translateX(${splitProgress * 140}vw)`,
                opacity: 1 - splitProgress,
              }}
            >
              <p className="max-w-[220px] text-base leading-relaxed">
                Building Trust
                <br />
                for Over a Decade
              </p>
              <LockKeyhole
                aria-hidden="true"
                className="absolute right-6 top-6 md:right-10 md:top-10"
                size={24}
                fill="currentColor"
                strokeWidth={1.5}
              />
              <p
                aria-label="36 plus"
                className="absolute bottom-5 right-5 flex items-start font-medium leading-none text-[clamp(48px,13vw,68px)] md:bottom-8 md:right-10 md:text-[clamp(68px,8vw,100px)]"
              >
                36<sup className="mt-1 text-[0.4em]">+</sup>
              </p>
            </article>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 bg-white px-6 py-9 text-center sm:py-11">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#d9ae32] sm:text-sm">
            FIRSTMETA INFRASTRUCTURE SOLUTIONS
          </p>
          <h2
            id="company-highlights-title"
            className="font-semibold leading-tight text-[#111827]"
            style={{ fontSize: "clamp(30px, 4vw, 52px)" }}
          >
            Building Better Communities
          </h2>
          <div className="mx-auto mt-6 h-1 w-16 bg-[#d9ae32]" />
        </div>
      </div>
    </section>
  );
}
