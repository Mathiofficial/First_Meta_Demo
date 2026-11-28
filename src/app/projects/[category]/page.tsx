import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  MapPin,
} from "lucide-react";
import { ResidentialFloorPlans } from "../../../components/ResidentialFloorPlans";
import { ResidentialGallery } from "../../../components/ResidentialGallery";
import { ResidentialFacilities } from "../../../components/ResidentialFacilities";
import { ResidentialInvestment } from "../../../components/ResidentialInvestment";
import { ResidentialSpecifications } from "../../../components/ResidentialSpecifications";
import { CommercialPortfolio } from "../../../components/CommercialPortfolio";
import { ProjectShareButton } from "../../../components/ProjectShareButton";
import { RenovationShowcase } from "../../../components/RenovationShowcase";
import { withBasePath } from "@/lib/site-paths";

const PROJECT_CATEGORIES = {
  residential: {
    name: "Residential",
    title: "West CIT Nagar Residences",
    description:
      "Two premium apartments for sale — a 1,141 sq.ft 3 BHK family residence and a 558 sq.ft 1 BHK — in the heart of Chennai, minutes from T. Nagar, Saidapet and Mambalam.",
    image: "/media/room-furnished.jpg",
    imageAlt: "A warm, furnished contemporary residential interior",
    focus: ["Homes & living spaces", "Thoughtful planning", "Quality construction"],
  },
  commercial: {
    name: "Commercial",
    title: "Commercial Landmarks",
    description:
      "Premium corporate workspaces, high-end IT parks, and logistics infrastructure engineered to enable growth and long-term corporate durability.",
    image: "/images/download%20(3).png",
    imageAlt: "Illuminated digital architectural model of a commercial building",
    focus: ["Commercial spaces", "Infrastructure", "Community development"],
  },
  renovation: {
    name: "Renovation",
    title: "Premium Renovations",
    description:
      "Revitalizing historical structures and remodeling standard residential layouts into luxurious customized modern spaces with absolute architectural precision.",
    image: "/media/room-empty.jpg",
    imageAlt: "A bright, modern interior ready to be transformed",
    focus: ["Space improvements", "Interior upgrades", "Renewed functionality"],
  },
} as const;

type ProjectCategory = keyof typeof PROJECT_CATEGORIES;
type ProjectPageProps = {
  params: Promise<{ category: string }>;
};

function isProjectCategory(category: string): category is ProjectCategory {
  return Object.prototype.hasOwnProperty.call(PROJECT_CATEGORIES, category);
}

export function generateStaticParams() {
  return Object.keys(PROJECT_CATEGORIES).map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { category } = await params;
  if (!isProjectCategory(category)) return { title: "Project | Firstmeta" };

  return {
    title: `${PROJECT_CATEGORIES[category].name} Projects | Firstmeta`,
    description: PROJECT_CATEGORIES[category].description,
  };
}

export default async function ProjectCategoryPage({
  params,
}: ProjectPageProps) {
  const { category } = await params;
  if (!isProjectCategory(category)) notFound();

  const project = PROJECT_CATEGORIES[category];
  const isCommercial = category === "commercial";
  const isRenovation = category === "renovation";
  const isShowcaseHero = isCommercial || isRenovation;

  if (category === "residential") return <ResidentialProjectPage />;

  return (
    <main className="bg-[#07090c]">
      <section
        className={`relative isolate flex overflow-hidden text-white ${
          isCommercial
            ? "min-h-[clamp(340px,21vw,460px)] items-center justify-center pb-12 pt-32"
            : isRenovation
              ? "min-h-[clamp(420px,25vw,500px)] items-center justify-center pb-12 pt-32"
            : "min-h-[76svh] items-end pb-14 pt-32 sm:pb-20"
        }`}
      >
        <Image
          src={withBasePath(project.image)}
          alt={project.imageAlt}
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 ${
            isCommercial
              ? "bg-gradient-to-r from-[#081629]/90 via-[#082d36]/75 to-[#063a34]/80"
              : isRenovation
                ? "bg-gradient-to-r from-[#3b2417]/90 via-[#302628]/75 to-[#242833]/80"
                : "bg-gradient-to-r from-black/85 via-black/55 to-black/20"
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 ${
            isShowcaseHero
              ? "bg-black/10"
              : "bg-gradient-to-t from-[#07090c] via-transparent to-black/20"
          }`}
        />

        <div
          className={`site-pad mx-auto w-full ${
            isShowcaseHero ? "max-w-[1000px] text-center" : "max-w-[1600px]"
          }`}
        >
          {isCommercial ? (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e2ae30]">
                  Infrastructure Excellence
                </p>
                <ProjectShareButton
                  title={`${project.title} | Firstmeta`}
                  text={project.description}
                />
              </div>
              <h1 className="font-heading text-balance text-[clamp(40px,4.5vw,58px)] font-bold leading-[1.02] tracking-[-0.045em]">
                Commercial Landmarks
              </h1>
              <p className="mx-auto mt-6 max-w-[700px] text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
                Premium corporate workspaces, high-end IT parks, and logistics
                infrastructure engineered to enable growth and long-term
                corporate durability.
              </p>
            </>
          ) : isRenovation ? (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e2ae30]">
                  Bespoke Transformations
                </p>
                <ProjectShareButton
                  title={`${project.title} | Firstmeta`}
                  text={project.description}
                />
              </div>
              <h1 className="font-heading text-balance text-[clamp(40px,4.5vw,58px)] font-bold leading-[1.02] tracking-[-0.045em]">
                {project.title}
              </h1>
              <p className="mx-auto mt-6 max-w-[780px] text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
                {project.description}
              </p>
            </>
          ) : (
            <>
              <Link
                href="/#projects"
                className="mb-12 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ArrowLeft aria-hidden="true" size={16} />
                All projects
              </Link>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Firstmeta / Projects / {project.name}
              </p>
              <h1 className="font-heading max-w-[900px] text-balance text-[clamp(44px,7vw,88px)] font-semibold leading-[0.98] tracking-[-0.05em]">
                {project.title}
              </h1>
              <p className="mt-6 max-w-[650px] text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                {project.description}
              </p>
              <Link
                href="/#contact"
                className="mt-8 inline-flex min-h-12 items-center gap-8 bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-[#e8ecec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-black"
              >
                Discuss a project
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </>
          )}
        </div>
      </section>

      {isCommercial ? (
        <CommercialPortfolio />
      ) : isRenovation ? (
        <RenovationShowcase />
      ) : (
        <section className="bg-[#fafaf9] py-[clamp(56px,8vw,104px)] text-[#111827]">
          <div className="site-pad mx-auto grid max-w-[1440px] gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Project focus
              </p>
              <h2 className="font-heading mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                A considered approach, from the ground up.
              </h2>
            </div>
            <ul className="divide-y divide-[#111827]/10 border-y border-[#111827]/10">
              {project.focus.map((item, index) => (
                <li
                  key={item}
                  className="flex items-center gap-5 py-5 text-sm font-medium sm:text-base"
                >
                  <span className="font-mono text-xs text-gold">
                    0{index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}

function ResidentialProjectPage() {
  const brochurePath = withBasePath("/media/west-cit-nagar-residences.pdf");

  const facts = [
    { label: "Status", value: "Pre-Launch" },
    { label: "Project Type", value: "Boutique Residence" },
    { label: "Homes Available", value: "2 Homes for Sale" },
    { label: "Sizes", value: "558 & 1,141 Sq.Ft." },
    { label: "Base Rate", value: "₹22,000/Sq.Ft.*" },
  ];

  return (
    <main className="relative min-h-screen bg-[#f7f7f4] text-[#111827]">
      <section className="relative isolate min-h-screen overflow-hidden bg-[#080b12] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 18% 22%, rgba(80,104,181,.28), transparent 42%), radial-gradient(ellipse at 86% 25%, rgba(212,166,42,.16), transparent 34%), radial-gradient(ellipse at 66% 90%, rgba(90,125,205,.18), transparent 40%), linear-gradient(130deg, #080b12, #111827 55%, #090b11)",
        }}
      />
      <div className="site-pad mx-auto flex min-h-screen max-w-[1000px] flex-col justify-center py-24 text-center sm:py-28">
        <div className="rounded-[28px] border border-white/15 bg-white/[0.055] px-5 py-8 shadow-[0_32px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:px-8 sm:py-10 lg:px-12">
          <div className="mb-7 flex flex-wrap items-center justify-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
              New Project <span className="mx-2 text-gold">•</span> Pre-Launch
            </span>
            <a
              href={brochurePath}
              download="West-CIT-Nagar-Residences-Brochure.pdf"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#101827] transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#080b12]"
            >
              <Download aria-hidden="true" size={15} />
              Download brochure
            </a>
          </div>

          <h1 className="mx-auto max-w-[820px] font-serif text-[clamp(36px,3.8vw,56px)] font-semibold leading-[1.05] tracking-[-0.035em]">
            West CIT Nagar Residences
          </h1>
          <p className="mx-auto mt-6 max-w-[780px] text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
            Two premium apartments for sale — a 1,141 sq.ft 3 BHK family
            residence and a 558 sq.ft 1 BHK — in the heart of Chennai, minutes
            from T. Nagar, Saidapet and Mambalam.
          </p>

          <div className="mx-auto mt-8 flex max-w-[800px] items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-4 text-left text-sm leading-6 text-white/90 backdrop-blur-xl sm:items-center sm:rounded-full sm:px-7">
            <MapPin
              aria-hidden="true"
              size={18}
              className="mt-1 shrink-0 text-gold sm:mt-0"
            />
            <p>
              <span className="font-semibold">Location:</span> West CIT Nagar,
              Chennai — 600035 (off GN Chetty Road, near Tirumangalam &amp;
              Panagal Park)
            </p>
          </div>

          <dl className="mx-auto mt-10 grid w-full max-w-[900px] grid-cols-2 gap-x-3 rounded-2xl border border-white/10 bg-black/10 px-4 py-4 text-left backdrop-blur-xl sm:grid-cols-3 sm:px-5 lg:mt-12 lg:grid-cols-5">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-white/10 px-2 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-4 sm:last:border-r-0"
              >
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55 sm:text-xs">
                  {fact.label}
                </dt>
                <dd className="mt-3 text-sm font-semibold leading-6 text-white sm:text-base">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      </section>
      <section
        aria-labelledby="residential-overview-title"
        className="bg-[#f7f7f4] py-[clamp(72px,9vw,128px)] text-[#111827]"
      >
        <div className="site-pad mx-auto grid max-w-[1000px] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#b58a17]">
              Overview
            </p>
            <h2
              id="residential-overview-title"
              className="max-w-[600px] font-serif text-[clamp(30px,2.8vw,40px)] font-semibold leading-[1.08] tracking-[-0.035em]"
            >
              Two apartments. One central Chennai address.
            </h2>
            <p className="mt-6 text-base leading-7 text-[#334155]">
              Designed for a quieter, considered life without leaving the city
              you love.
            </p>
            <p className="mt-5 max-w-[600px] text-sm leading-6 text-[#475569] sm:text-[15px] sm:leading-7">
              West CIT Nagar sits between T. Nagar&apos;s shopping spine and
              Saidapet&apos;s transit lines — Tirumangalam, Panagal Park, SIET
              College and Mambalam railway are all within a short walk or drive.
            </p>
            <p className="mt-4 max-w-[600px] text-sm leading-6 text-[#475569] sm:text-[15px] sm:leading-7">
              Both flats are finished to FirstMeta&apos;s premium standard at a
              base rate of ₹22,000 per sq.ft. Statutory charges, utilities and
              registration are billed at actuals.
            </p>
          </div>

          <figure className="relative aspect-[4/4.2] min-h-[360px] overflow-hidden rounded-[24px] bg-[#dfe5e3] shadow-[0_24px_70px_rgba(15,23,42,0.16)]">
            <Image
              src={withBasePath("/media/cit-elevation.jpg")}
              alt="Architectural elevation rendering of West CIT Nagar Residences"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover object-center"
            />
            <figcaption className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-[#062b20]/90 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
              Architectural Elevation
            </figcaption>
          </figure>
        </div>
      </section>
      <ResidentialFloorPlans />
      <ResidentialGallery />
      <ResidentialSpecifications />
      <ResidentialFacilities />
      <ResidentialInvestment />
    </main>
  );
}
