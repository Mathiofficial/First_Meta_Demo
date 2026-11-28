"use client";

import Image from "next/image";
import { useState } from "react";
import { withBasePath } from "@/lib/site-paths";

type ViewMode = "before" | "after";

type ImageView = {
  image: string;
  alt: string;
  label: string;
};

type RenovationImageComparisonProps = {
  before: ImageView;
  after: ImageView;
};

export function RenovationImageComparison({
  before,
  after,
}: RenovationImageComparisonProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("after");
  const view = viewMode === "before" ? before : after;

  return (
    <div>
      <figure className="relative aspect-[1.22] overflow-hidden rounded-[16px] bg-[#e6e9e8]">
        <Image
          src={withBasePath(view.image)}
          alt={view.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        <figcaption className="absolute right-4 top-4 rounded-full bg-[#dfb52f] px-4 py-2 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg sm:text-xs">
          {view.label}
        </figcaption>
      </figure>

      <div
        aria-label="Before and after images"
        className="mt-5 grid grid-cols-2 gap-3"
        role="group"
      >
        <button
          type="button"
          aria-pressed={viewMode === "before"}
          onClick={() => setViewMode("before")}
          className={`min-h-11 rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb52f] focus-visible:ring-offset-2 ${
            viewMode === "before"
              ? "bg-[#101a2e] text-white"
              : "text-[#64748b] hover:bg-[#f1f3f5]"
          }`}
        >
          Before
        </button>
        <button
          type="button"
          aria-pressed={viewMode === "after"}
          onClick={() => setViewMode("after")}
          className={`min-h-11 rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb52f] focus-visible:ring-offset-2 ${
            viewMode === "after"
              ? "bg-[#101a2e] text-white"
              : "text-[#64748b] hover:bg-[#f1f3f5]"
          }`}
        >
          After Restructuring
        </button>
      </div>
    </div>
  );
}
