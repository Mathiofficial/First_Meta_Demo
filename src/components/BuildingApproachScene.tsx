"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  init,
  type ScrollJourneyController,
} from "./ScrollJourney";
import { withBasePath } from "@/lib/site-paths";

interface BuildingApproachSceneProps {
  progress: number;
  active: boolean;
}

export function BuildingApproachScene({
  progress,
  active,
}: BuildingApproachSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<ScrollJourneyController | null>(null);
  const progressRef = useRef(progress);
  const activeRef = useRef(active);
  const [unavailable, setUnavailable] = useState(false);

  progressRef.current = progress;
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let controller: ScrollJourneyController | null = null;

    init(canvas, {
      progress: progressRef.current,
      active: activeRef.current,
    })
      .then((instance) => {
        if (disposed) {
          instance.destroy();
          return;
        }

        controller = instance;
        controllerRef.current = instance;
        instance.setProgress(progressRef.current);
        instance.setActive(activeRef.current);
      })
      .catch((error: unknown) => {
        if (disposed) return;
        console.error("Unable to load the Strukt scroll journey.", error);
        setUnavailable(true);
      });

    return () => {
      disposed = true;
      controller?.destroy();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.setProgress(progress);
  }, [progress]);

  useEffect(() => {
    controllerRef.current?.setActive(active);
  }, [active]);

  return (
    <>
      {unavailable && active && progress > 0.01 && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 overflow-hidden bg-[#070605]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,#2a1608_0%,#0b0705_48%,#020203_100%)]" />
          <div className="absolute bottom-0 left-[8%] h-[45vh] w-[18vw] bg-[#0b0a09]" />
          <div className="absolute bottom-0 right-[8%] h-[50vh] w-[17vw] bg-[#0b0a09]" />
          <div
            className="absolute bottom-0 left-1/2 h-[78vh] w-[30vw] min-w-[220px] -translate-x-1/2 bg-[#0b0a09]"
            style={{
              clipPath: "polygon(15% 100%, 15% 18%, 30% 18%, 30% 6%, 70% 6%, 70% 18%, 85% 18%, 85% 100%)",
            }}
          >
            <div
              className="absolute inset-0 opacity-80"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent 0 22px, rgba(255,176,102,.9) 22px 33px), repeating-linear-gradient(90deg, transparent 0 20px, rgba(255,176,102,.65) 20px 29px)",
              }}
            />
          </div>
          <p className="absolute inset-x-6 top-1/2 z-10 -translate-y-1/2 text-center text-sm text-white/70">
            The 3D journey requires WebGL and the Three.js r128 scripts.
          </p>
        </div>
      )}

      <canvas
        ref={canvasRef}
        aria-label="Scroll-driven approach to a lit city tower"
        className="fixed inset-0 z-0 h-screen w-screen"
        style={{
          opacity: active && !unavailable ? 1 : 0,
          visibility: active && !unavailable ? "visible" : "hidden",
          pointerEvents: "none",
        }}
      />

      {active && !unavailable && progress > 0.01 && (
        <>
          <div className="pointer-events-none fixed left-4 top-4 z-10">
            <Image
              src={withBasePath("/media/firstmeta-logo.jpg")}
              alt="Firstmeta logo"
              width={44}
              height={44}
              priority
              className="h-11 w-11 rounded-full object-cover"
            />
          </div>
          <div className="pointer-events-none fixed right-5 top-1/2 z-10 h-[120px] w-[2px] -translate-y-1/2 bg-white/15">
            <div
              className="absolute bottom-0 left-0 right-0 bg-[#f6b94d]"
              style={{ height: `${progress * 100}%` }}
            />
          </div>
        </>
      )}
    </>
  );
}
