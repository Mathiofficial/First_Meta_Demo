"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";

type ProjectShareButtonProps = {
  title: string;
  text: string;
};

export function ProjectShareButton({ title, text }: ProjectShareButtonProps) {
  const [feedback, setFeedback] = useState("");

  async function shareProject() {
    const shareData = {
      title,
      text,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
        setFeedback("Project link copied.");
        return;
      }

      setFeedback("Sharing is not available in this browser.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setFeedback("Unable to share this project.");
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={shareProject}
        className="inline-flex min-h-8 items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e2ae30] transition-colors hover:bg-white/[0.16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2ae30]"
      >
        <Link2 aria-hidden="true" size={13} />
        Share Project
      </button>
      {feedback && (
        <span aria-live="polite" className="text-xs text-white/80">
          {feedback}
        </span>
      )}
    </div>
  );
}
