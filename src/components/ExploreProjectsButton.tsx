"use client";

import { OPEN_PROJECTS_DROPDOWN_EVENT } from "./project-dropdown-events";

export function ExploreProjectsButton() {
  return (
    <button
      type="button"
      className="fm-hero-primary-btn"
      onClick={() =>
        window.dispatchEvent(new Event(OPEN_PROJECTS_DROPDOWN_EVENT))
      }
    >
      Explore Projects
    </button>
  );
}
