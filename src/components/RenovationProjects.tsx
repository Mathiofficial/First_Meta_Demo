"use client";

export type RenovationProjectId =
  | "heritage-villa-restoration"
  | "bespoke-penthouse-remodel";

const RENOVATION_PROJECTS = [
  {
    id: "heritage-villa-restoration",
    name: "Heritage Villa Restoration",
    location: "Mylapore, Chennai",
    year: "2025",
  },
  {
    id: "bespoke-penthouse-remodel",
    name: "Bespoke Penthouse Remodel",
    location: "Adyar, Chennai",
    year: "2026",
  },
] as const;

type RenovationProjectsProps = {
  selectedProject: RenovationProjectId;
  onSelectProject: (projectId: RenovationProjectId) => void;
};

export function RenovationProjects({
  selectedProject,
  onSelectProject,
}: RenovationProjectsProps) {
  return (
    <section
      aria-label="Renovation projects"
      className="bg-[#f6f8fb] py-[clamp(48px,6vw,72px)]"
    >
      <div className="site-pad mx-auto grid max-w-[1080px] gap-4 sm:grid-cols-2 sm:gap-6">
        {RENOVATION_PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            aria-pressed={selectedProject === project.id}
            onClick={() => onSelectProject(project.id)}
            className={`flex min-h-[104px] w-full cursor-pointer flex-col items-center justify-center rounded-[14px] border bg-white px-5 py-5 text-center transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb52f] focus-visible:ring-offset-2 ${
              selectedProject === project.id
                ? "border-[#dfb52f] shadow-[0_12px_30px_rgba(16,24,40,0.06)]"
                : "border-transparent"
            }`}
          >
            <span className="text-lg font-bold leading-tight tracking-[-0.02em] text-[#101828] sm:text-xl">
              {project.name}
            </span>
            <p
              className={`mt-2 text-xs ${
                selectedProject === project.id
                  ? "text-[#b58a17]"
                  : "text-[#64748b]"
              }`}
            >
              {project.location} · {project.year}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
