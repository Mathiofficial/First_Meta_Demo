"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/site-paths";

const BUILD_STAGES = [
  { label: "Plan", end: 0.12 },
  { label: "Walls", end: 0.45 },
  { label: "Furnishing", end: 0.88 },
  { label: "3D overview", end: 1 },
];

const FLOOR_PLAN_IDS = ["flat-01", "flat-02"] as const;
type FloorPlanId = (typeof FLOOR_PLAN_IDS)[number];

type FloorPlan = {
  tabLabel: string;
  flatLabel: string;
  configuration: string;
  introduction: string;
  heading: string;
  description: string;
  viewerPath: string;
  details: { label: string; value: string }[];
};

const FLOOR_PLANS: Record<FloorPlanId, FloorPlan> = {
  "flat-01": {
    tabLabel: "Flat 01: 3 BHK (1,141 Sq.Ft.)",
    flatLabel: "Flat 01",
    configuration: "3 BHK",
    introduction:
      "Follow the 1,141 sq ft Flat 01 plan as it transforms from a 2D layout into a furnished 3D home.",
    heading: "A clear view of every space.",
    description:
      "Scroll to raise the walls, bring the rooms to life and explore the completed layout.",
    viewerPath: "/media/flat-01-3d-viewer/?embed=1",
    details: [
      { label: "Built-up area", value: "1,141 sq ft" },
      { label: "Bedrooms", value: "3" },
      { label: "Toilets", value: "3" },
      { label: "Kitchen", value: "1" },
      { label: "Service room", value: "1" },
      { label: "Balconies", value: "3" },
    ],
  },
  "flat-02": {
    tabLabel: "Flat 02: 1 BHK (558 Sq.Ft.)",
    flatLabel: "Flat 02",
    configuration: "1 BHK",
    introduction:
      "Follow the 558 sq ft Flat 02 plan as it transforms from a 2D layout into a furnished 3D home.",
    heading: "Flat 02: Premium 1 BHK",
    description:
      "A compact yet premium 1 BHK flat with a grand 16-foot balcony, optimized open concept living, and maximum space utility.",
    viewerPath: "/media/flat-02-1bhk-3d-viewer/?embed=1",
    details: [
      { label: "Living", value: `13'3" × 9'1"` },
      { label: "Kitchen", value: `6'6" × 9'1"` },
      { label: "Bedroom", value: `11'1" × 8'6"` },
      { label: "Toilet", value: `4'0" × 8'6"` },
      { label: "Balcony", value: `16'0" × 2'6"` },
      { label: "Total Area", value: "558 Sq.Ft." },
    ],
  },
};

function getBuildStage(progress: number) {
  const stage = BUILD_STAGES.findIndex((item) => progress < item.end);
  return stage === -1 ? BUILD_STAGES.length - 1 : stage;
}

export function ResidentialFloorPlans() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLIFrameElement>(null);
  const [selectedPlanId, setSelectedPlanId] =
    useState<FloorPlanId>("flat-01");
  const [progress, setProgress] = useState(0);
  const [exploring, setExploring] = useState(false);
  const selectedPlan = FLOOR_PLANS[selectedPlanId];

  const syncProgress = useCallback(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const scrollDistance = timeline.offsetHeight - window.innerHeight;
    const nextProgress =
      scrollDistance > 0
        ? Math.min(
            1,
            Math.max(0, -timeline.getBoundingClientRect().top / scrollDistance),
          )
        : 0;

    setProgress(Math.round(nextProgress * 100) / 100);
    viewerRef.current?.contentWindow?.postMessage(
      { type: "residential-plan-progress", progress: nextProgress },
      window.location.origin,
    );
  }, []);

  useEffect(() => {
    let frame = 0;

    const scheduleSync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        syncProgress();
      });
    };

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    scheduleSync();

    return () => {
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [syncProgress]);

  const activeStage = getBuildStage(progress);
  const currentStage = BUILD_STAGES[activeStage];

  const toggleExplore = () => {
    const nextExploring = !exploring;
    viewerRef.current?.contentWindow?.postMessage(
      {
        type: nextExploring
          ? "residential-plan-enter-explore"
          : "residential-plan-exit-explore",
      },
      window.location.origin,
    );
    setExploring(nextExploring);
  };

  return (
    <section
      aria-labelledby="residential-floor-plans-title"
      className="bg-[#f7f7f4] text-[#111827]"
    >
      <header className="site-pad mx-auto max-w-[1000px] pb-8 pt-[clamp(56px,7vw,88px)] sm:pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b58a17]">
          Floor Plans
        </p>
        <div className="mt-4">
          <h2
            id="residential-floor-plans-title"
            className="max-w-[640px] font-serif text-[clamp(30px,2.6vw,40px)] font-semibold leading-[1.08] tracking-[-0.035em]"
          >
            Designed for modern living.
          </h2>
          <p className="mt-4 max-w-[640px] text-sm leading-6 text-[#475569] sm:text-[15px] sm:leading-7">
            {selectedPlan.introduction}
          </p>
        </div>
        <div
          role="group"
          aria-label="Select a floor plan"
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {FLOOR_PLAN_IDS.map((planId) => {
            const plan = FLOOR_PLANS[planId];
            const isSelected = selectedPlanId === planId;

            return (
              <button
                key={planId}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  if (isSelected) return;
                  setSelectedPlanId(planId);
                  setExploring(false);
                }}
                className={`min-h-12 rounded-full border px-5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b58a17] focus-visible:ring-offset-2 sm:text-sm ${
                  isSelected
                    ? "border-[#111827] bg-[#111827] text-white"
                    : "border-[#111827]/20 bg-white text-[#111827] hover:border-[#b58a17]"
                }`}
              >
                {plan.tabLabel}
              </button>
            );
          })}
        </div>
      </header>

      <div
        ref={timelineRef}
        className="relative h-[360svh] lg:h-[700svh]"
        role="region"
        aria-label={`Scroll-driven ${selectedPlan.flatLabel} ${selectedPlan.configuration} 3D floor plan`}
      >
        <div className="sticky top-0 h-svh min-h-0 lg:min-h-[640px]">
          <div className="site-pad mx-auto h-full max-w-[1000px] py-3 sm:py-4">
            <div className="grid h-full min-h-0 grid-rows-[0.8fr_1.2fr] gap-3 rounded-[24px] border border-[#111827]/10 bg-white p-3 shadow-[0_24px_70px_rgba(15,23,42,0.1)] sm:gap-5 sm:p-5 lg:grid-cols-[1.15fr_0.85fr] lg:grid-rows-1 lg:gap-8 lg:rounded-[28px] lg:p-7">
              <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[#f7f7f4]">
                <iframe
                  key={selectedPlanId}
                  ref={viewerRef}
                  title={`${selectedPlan.flatLabel} ${selectedPlan.configuration} 3D floor plan scroll experience`}
                  src={withBasePath(selectedPlan.viewerPath)}
                  className="block h-full w-full border-0"
                  loading="eager"
                  onLoad={syncProgress}
                />
                <div className="pointer-events-none absolute left-3 top-3 rounded-full border border-[#111827]/10 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569] shadow-sm sm:left-5 sm:top-5 sm:px-4 sm:py-2 sm:text-[11px]">
                  Scroll to build
                </div>
              </div>

              <aside className="flex min-h-0 flex-col justify-center overflow-y-auto px-1 py-1 sm:px-2 lg:overflow-visible lg:px-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b58a17]">
                    {selectedPlan.flatLabel}
                    <span className="mx-2 text-[#cbd5e1]">/</span>
                    {selectedPlan.configuration}
                  </p>
                  <span
                    aria-live="polite"
                    aria-atomic="true"
                    className="shrink-0 rounded-full bg-[#f3efe3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7c5c0d] sm:text-[11px]"
                  >
                    {currentStage.label}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-[clamp(20px,2vw,28px)] font-semibold leading-[1.12] tracking-[-0.03em]">
                  {selectedPlan.heading}
                </h3>
                <p className="mt-3 text-xs leading-5 text-[#475569] sm:text-sm sm:leading-6">
                  {selectedPlan.description}
                </p>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.12em] text-[#64748b] sm:text-xs">
                    <span>Build progress</span>
                    <span>{Math.round(progress * 100)}%</span>
                  </div>
                  <div
                    className="mt-2 h-1 overflow-hidden rounded-full bg-[#e5e7eb]"
                    role="progressbar"
                    aria-label="3D floor plan build progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progress * 100)}
                  >
                    <div
                      className="h-full rounded-full bg-[#b58a17] transition-[width] duration-150"
                      style={{ width: `${progress * 100}%` }}
                    />
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#111827]/10 pt-3 sm:mt-6 sm:gap-x-6 sm:gap-y-3 sm:pt-5">
                  {selectedPlan.details.map((detail) => (
                    <div key={detail.label}>
                      <dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#64748b] sm:text-[10px] sm:tracking-[0.15em]">
                        {detail.label}
                      </dt>
                      <dd className="mt-0.5 text-xs font-semibold text-[#111827] sm:mt-1 sm:text-sm">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                  {BUILD_STAGES.map((stage, index) => (
                    <span
                      key={stage.label}
                      className={`rounded-full px-2.5 py-1 text-[9px] font-medium sm:px-3 sm:text-[10px] ${
                        index === activeStage
                          ? "bg-[#111827] text-white"
                          : "bg-[#f1f2f0] text-[#64748b]"
                      }`}
                    >
                      {stage.label}
                    </span>
                  ))}
                </div>

                {(progress >= 0.99 || exploring) && (
                  <button
                    type="button"
                    onClick={toggleExplore}
                    className="mt-4 min-h-10 self-start rounded-full bg-[#111827] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#263248] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b58a17] focus-visible:ring-offset-2"
                  >
                    {exploring ? "Back to scroll" : "Explore freely"}
                  </button>
                )}
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}