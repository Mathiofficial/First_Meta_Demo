"use client";

import Link from "next/link";
import { RenovationImageComparison } from "./RenovationImageComparison";
import type { RenovationProjectId } from "./RenovationProjects";

type ImageView = {
  image: string;
  alt: string;
  label: string;
};

type CaseStudy = {
  title: string;
  subtitle: string;
  description: string;
  challenge: string;
  result: string;
  before: ImageView;
  after: ImageView;
};

const CASE_STUDIES: Record<RenovationProjectId, CaseStudy> = {
  "heritage-villa-restoration": {
    title: "Heritage Villa Restoration",
    subtitle: "Dravidian Woodwork, Structural Strengthening, Smart Systems",
    description:
      "A meticulous heritage renovation combining century-old Dravidian teak structural pillars with state-of-the-art intelligent lighting, bespoke modular kitchen layout, and imported marble flooring. Our structural engineering team fully reinforced the retrofitted foundations to double the building life expectancy.",
    challenge:
      "The building suffered from deep moisture decay in load-bearing masonry, sagging wooden ceiling joists, and obsolete wiring/plumbing systems.",
    result:
      "Completely consolidated foundations, refurbished premium structural timber elements, integrated concealed architectural lighting, high-end automated plumbing systems, and gorgeous luxury finishes.",
    before: {
      image: "/media/before.png",
      alt: "Illustrative bedroom interior before renovation",
      label: "Before State",
    },
    after: {
      image: "/media/after.png",
      alt: "Illustrative bedroom interior after renovation",
      label: "After Transformation",
    },
  },
  "bespoke-penthouse-remodel": {
    title: "Bespoke Penthouse Remodel",
    subtitle: "Minimalist Interior Redesign, High-End Italian Fit-outs",
    description:
      "An extensive interior remodeling of a premium waterfront penthouse into a sleek minimalist sanctuary. The design employs a cohesive neutral color scheme, hidden flush-to-wall storage installations, custom-designed Italian marble backdrops, and automated smart-home entertainment controls.",
    challenge:
      "A dated, fragmented interior layout with poor flow, low natural light, and excessive partitioning blocking panoramic ocean views.",
    result:
      "Created a gorgeous open-concept living zone, installed floor-to-ceiling high-wind resistant glass windows, set up bespoke smart lighting scenes, and added luxury built-in cabinetry.",
    before: {
      image: "/media/cit-interior-kitchen-N5P-QFbR.jpg",
      alt: "Illustrative kitchen interior before the penthouse remodel",
      label: "Before State",
    },
    after: {
      image: "/media/room-lounge.jpg",
      alt: "Illustrative open-plan interior after the penthouse remodel",
      label: "After Transformation",
    },
  },
};

type RenovationCaseStudyProps = {
  projectId: RenovationProjectId;
};

export function RenovationCaseStudy({ projectId }: RenovationCaseStudyProps) {
  const project = CASE_STUDIES[projectId];

  return (
    <section className="bg-[#f6f8fb] py-[clamp(56px,7vw,88px)] text-[#101828]">
      <div className="site-pad mx-auto max-w-[1280px]">
        <article
          aria-labelledby={`${projectId}-title`}
          className="grid gap-8 rounded-[24px] bg-white p-5 shadow-[0_16px_48px_rgba(16,24,40,0.04)] sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12"
        >
          <RenovationImageComparison
            before={project.before}
            after={project.after}
          />

          <div className="flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b58a17]">
              Project Scope
            </p>
            <h2
              id={`${projectId}-title`}
              className="mt-4 font-heading text-[clamp(28px,3vw,38px)] font-bold leading-tight tracking-[-0.04em]"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-sm font-medium leading-6 text-[#64748b]">
              {project.subtitle}
            </p>
            <div className="mt-6 h-0.5 w-14 bg-[#dfb52f]" />
            <p className="mt-6 text-sm leading-6 text-[#334155] sm:text-base sm:leading-7">
              {project.description}
            </p>

            <div className="mt-7 space-y-4">
              <section className="rounded-xl bg-[#f6f8fb] p-5">
                <h3 className="text-sm font-bold text-[#101828]">
                  The Challenge (Before)
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#334155]">
                  {project.challenge}
                </p>
              </section>
              <section className="rounded-xl bg-[#fdfbf4] p-5">
                <h3 className="text-sm font-bold text-[#b58a17]">
                  The Result (After)
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#334155]">
                  {project.result}
                </p>
              </section>
            </div>
          </div>
        </article>

        <div className="mx-auto flex min-h-[132px] max-w-[960px] flex-col items-center justify-center gap-5 rounded-xl bg-white px-6 py-6 sm:flex-row sm:gap-11 sm:px-8">
          <Link
            href="/#contact"
            className="inline-flex min-h-[77px] w-full max-w-[330px] items-center justify-center rounded-md bg-[#dfb52f] px-6 text-center text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#cda321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b58a17] focus-visible:ring-offset-2"
          >
            Plan Your Renovation
          </Link>
          <p className="max-w-[260px] text-base leading-7 text-[#64748b]">
            Site assessment &amp; estimation provided.
          </p>
        </div>
      </div>
    </section>
  );
}