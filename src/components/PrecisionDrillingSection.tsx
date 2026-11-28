import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ContactModalTrigger } from "./ContactModalTrigger";
import { withBasePath } from "@/lib/site-paths";

const DRILLING_SERVICES = [
  "Custom drilling augers",
  "High-impact buckets",
  "Tungsten carbide tooling",
  "Field testing & optimization",
];

export function PrecisionDrillingSection() {
  return (
    <section
      id="equipment"
      aria-labelledby="drilling-title"
      className="overflow-hidden border-b border-[#1f2b40]/15 bg-[#e8ecec] text-[#1f2b40]"
    >
      <div className="site-pad mx-auto max-w-[1600px] py-[clamp(72px,9vw,128px)]">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#1f2b40]/20 pb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.23em]">
            <span className="mr-3 text-[#b58a17]">02</span>
            Precision equipment
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#1f2b40]/50">
            Engineered for demanding ground conditions
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div className="reveal">
            <h2
              id="drilling-title"
              className="font-heading max-w-[700px] text-balance text-[clamp(40px,6vw,78px)] font-semibold leading-[0.98] tracking-[-0.055em]"
            >
              Precision Drilling &amp; Equipment
            </h2>
            <p className="mt-7 max-w-[620px] text-[15px] leading-7 text-[#1f2b40]/70 sm:text-base sm:leading-8">
              We provide high-performance drilling tools engineered for the most
              demanding ground conditions. Our precision-engineered equipment
              ensures maximum productivity and durability across various pile
              diameters.
            </p>
            <ContactModalTrigger
              className="mt-8 inline-flex min-h-12 items-center gap-8 bg-[#1f2b40] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#2b3b56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b58a17] focus-visible:ring-offset-4 focus-visible:ring-offset-[#e8ecec]"
            >
              Inquire now
              <ArrowUpRight
                aria-hidden="true"
                size={18}
                className="text-gold"
              />
            </ContactModalTrigger>
          </div>

          <figure className="reveal relative min-h-[320px] overflow-hidden border border-[#1f2b40]/15 bg-[#111b19] sm:min-h-[430px]">
            <Image
              src={withBasePath("/images/download%20(2).png")}
              alt="Illuminated architectural model of an urban development"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07100f]/90 via-transparent to-[#07100f]/10"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 px-4 py-3 text-[9px] font-medium uppercase tracking-[0.18em] text-white/70 sm:px-6">
              <span>Urban infrastructure model</span>
              <span>Firstmeta / 02</span>
            </figcaption>
          </figure>
        </div>

        <div className="reveal mt-14 grid border-y border-[#1f2b40]/20 sm:grid-cols-2 lg:grid-cols-4">
          {DRILLING_SERVICES.map((service, index) => (
            <div
              key={service}
              className="group min-h-[116px] border-b border-[#1f2b40]/15 px-4 py-5 last:border-b-0 sm:border-r sm:px-6 lg:border-b-0 lg:py-6"
            >
              <p className="mb-4 flex items-center justify-between text-[10px] font-mono text-[#b58a17]">
                0{index + 1}
                <ArrowUpRight
                  aria-hidden="true"
                  size={14}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </p>
              <h3 className="text-sm font-semibold leading-snug">{service}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
