"use client";

import { useState } from "react";
import {
  RenovationProjects,
  type RenovationProjectId,
} from "./RenovationProjects";
import { RenovationCaseStudy } from "./RenovationCaseStudy";

export function RenovationShowcase() {
  const [selectedProject, setSelectedProject] =
    useState<RenovationProjectId>("heritage-villa-restoration");

  return (
    <>
      <RenovationProjects
        selectedProject={selectedProject}
        onSelectProject={setSelectedProject}
      />
      <RenovationCaseStudy projectId={selectedProject} />
    </>
  );
}
