"use client";
import { useState } from "react";
import { ArrowUp } from "lucide-react";

const PILLS = [
  "Plan to 3D walkthrough",
  "Auto-furnish rooms",
  "Photoreal render",
  "Use a sample plan",
];

export function HeroUploadCard() {
  const [plan, setPlan] = useState<"free" | "pro">("free");

  return (
    <div className="w-full max-w-[540px] rounded-[24px] border border-white/20 bg-black/60 p-3.5 backdrop-blur-xl">
      {/* Textarea */}
      <textarea
        rows={2}
        placeholder="Drop a floor plan here, or describe your room…"
        className="w-full resize-none bg-transparent px-2 pt-1.5 pb-1 text-sm text-white placeholder:text-white/30 focus:outline-none"
      />

      {/* Controls row */}
      <div className="mt-1 flex items-center gap-2">
        {/* File input */}
        <label className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs text-white/50 transition-colors hover:border-white/30 hover:text-white">
          <input type="file" accept="image/*,.pdf" className="sr-only" />
          Add plan
        </label>

        {/* Plan toggle */}
        <div className="flex items-center rounded-full border border-white/15 text-xs">
          {(["free", "pro"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPlan(p)}
              className={[
                "h-8 rounded-full px-3 capitalize transition-colors",
                plan === p ? "bg-white text-black" : "text-white/40 hover:text-white",
              ].join(" ")}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Submit */}
        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-opacity hover:opacity-80">
          <ArrowUp size={15} strokeWidth={2.5} />
        </button>
      </div>

      {/* Suggestion pills */}
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {PILLS.map((p) => (
          <button
            key={p}
            className="rounded-full border border-white/[0.12] px-3 py-1 text-xs text-white/40 transition-colors hover:border-white/25 hover:text-white/70"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Fine print */}
      <p className="mt-2 px-1 text-[11px] text-white/25">
        PNG, JPG or WEBP up to 15 MB · about 5 minutes · Free needs no card
      </p>
    </div>
  );
}
