import Image from "next/image";
import { ArrowUpRight, Drill, PackageCheck, Wrench } from "lucide-react";
import { ContactModalTrigger } from "./ContactModalTrigger";
import { withBasePath } from "@/lib/site-paths";

const SUPPORT_SERVICES = [
  "Hardened core barrels",
  "Premium Tremie pipe systems",
  "Durable bullet teeth",
  "Kelly adapters & maintenance",
];

export function SupportSparesSection() {
  return (
    <section
      id="support"
      aria-labelledby="support-title"
      className="overflow-hidden border-b border-white/10 bg-[#0c1118] text-white"
    >
      <div className="site-pad mx-auto max-w-[1600px] py-[clamp(72px,9vw,128px)]">
        <div className="mb-9 flex items-end justify-between gap-5 border-b border-white/15 pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.23em] text-white/55">
              <span className="mr-3 text-gold">03</span>
              Field support
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/35">
              Parts that keep projects moving
            </p>
          </div>
          <Wrench aria-hidden="true" size={20} className="text-gold" />
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <figure className="reveal group relative min-h-[340px] overflow-hidden border border-white/15 bg-[#111923] sm:min-h-[470px]">
            <Image
              src={withBasePath("/images/download%20(1).png")}
              alt="Illuminated digital model of a high-rise neighborhood"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0c1118] via-[#0c1118]/15 to-[#0c1118]/10"
            />
            <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/25 bg-[#0c1118]/75 px-3 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-white/75 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Site-ready support
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                  Firstmeta infrastructure
                </p>
                <p className="mt-2 text-sm text-white/75">
                  Reliable components. Less downtime.
                </p>
              </div>
              <PackageCheck
                aria-hidden="true"
                size={22}
                className="shrink-0 text-gold"
              />
            </figcaption>
          </figure>

          <div className="reveal flex flex-col justify-center">
            <div className="max-w-[740px]">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Support, spares &amp; specialized tooling
              </p>
              <h2
                id="support-title"
                className="font-heading text-balance text-[clamp(38px,5.4vw,70px)] font-semibold leading-[0.98] tracking-[-0.05em]"
              >
                Keep every operation moving.
              </h2>
              <p className="mt-6 max-w-[650px] text-[15px] leading-7 text-white/60 sm:text-base sm:leading-8">
                Maintaining operational efficiency is critical. We offer a full
                range of durable wear parts and specialized components like
                Tremie Pipes and Core Barrels to keep your infrastructure
                projects running smoothly.
              </p>
              <ContactModalTrigger
                className="mt-7 inline-flex min-h-12 items-center gap-8 bg-[#3b220f] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#523016] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-[#0c1118]"
              >
                Inquire now
                <ArrowUpRight
                  aria-hidden="true"
                  size={18}
                  className="text-gold"
                />
              </ContactModalTrigger>
            </div>

            <div className="mt-10 border-t border-white/15">
              <p className="flex items-center gap-2 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                <Drill aria-hidden="true" size={14} className="text-gold" />
                Services included
              </p>
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {SUPPORT_SERVICES.map((service, index) => (
                  <li
                    key={service}
                    className="flex min-h-[58px] items-center gap-4 border-t border-white/10 text-sm text-white/80"
                  >
                    <span className="font-mono text-[10px] text-gold">
                      0{index + 1}
                    </span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}