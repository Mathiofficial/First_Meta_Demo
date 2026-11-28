import Image from "next/image";
import { ArrowUpRight, Building2 } from "lucide-react";
import { ContactModalTrigger } from "./ContactModalTrigger";
import { withBasePath } from "@/lib/site-paths";

const SERVICES = [
  "High-rise construction",
  "Piling & foundation",
  "Infrastructure development",
  "Residential & commercial projects",
];

export function ConstructionSection() {
  return (
    <section
      id="services"
      aria-labelledby="construction-title"
      className="relative isolate overflow-hidden border-y border-white/10 bg-[#07100f] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(90deg, transparent, black 80%)",
        }}
      />

      <div className="site-pad mx-auto max-w-[1600px] py-[clamp(72px,10vw,144px)]">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/50">
            <span className="mr-3 text-gold">01</span>
            Construction &amp; Infrastructure
          </p>
          <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/35">
            <Building2 aria-hidden="true" size={14} className="text-gold" />
            Firstmeta Infrastructure Solutions
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="reveal max-w-[680px]">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Built with purpose
            </p>
            <h2
              id="construction-title"
              className="font-heading text-balance text-[clamp(38px,6vw,76px)] font-semibold leading-[0.99] tracking-[-0.05em]"
            >
              Construction &amp; Infrastructure Excellence
            </h2>
            <p className="mt-7 max-w-[590px] text-[15px] leading-7 text-white/60 sm:text-base sm:leading-8">
              At FIRSTMETA INFRASTRUCTURE SOLUTIONS, we specialize in high-rise
              construction and heavy infrastructure. Our team ensures every
              project is handled with professionalism and care, delivering
              lasting value for our communities.
            </p>

            <ContactModalTrigger
              className="mt-9 inline-flex min-h-12 items-center gap-8 bg-[#104c3c] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#17634f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-[#07100f]"
            >
              Inquire now
              <ArrowUpRight aria-hidden="true" size={18} className="text-gold" />
            </ContactModalTrigger>
          </div>

          <div className="reveal relative min-h-[330px] overflow-hidden border border-white/15 bg-[#111b19] sm:min-h-[440px]">
            <Image
              src={withBasePath("/images/download%20(3).png")}
              alt="Illuminated high-rise buildings in a developing city"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center opacity-80"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07100f] via-transparent to-[#07100f]/20"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                  Shaping the skyline
                </p>
                <p className="mt-2 text-sm text-white/75">
                  Strong foundations. Lasting communities.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center border border-white/25 text-gold"
              >
                <ArrowUpRight size={18} />
              </span>
            </div>
            <span
              aria-hidden="true"
              className="absolute right-5 top-5 h-12 w-12 border-r border-t border-gold/70"
            />
          </div>
        </div>

        <div className="reveal mt-16 grid gap-6 border-t border-white/15 pt-7 sm:grid-cols-[minmax(150px,0.6fr)_2fr]">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
            Services included
          </h3>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {SERVICES.map((service, index) => (
              <li
                key={service}
                className="flex min-h-[62px] items-center gap-4 border-b border-white/10 py-4 text-sm text-white/80"
              >
                <span className="font-mono text-xs text-gold/80">
                  0{index + 1}
                </span>
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
