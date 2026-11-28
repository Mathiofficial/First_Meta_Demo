import Image from "next/image";
import { ContactModalTrigger } from "./ContactModalTrigger";
import { withBasePath } from "@/lib/site-paths";

const INFRASTRUCTURE_FEATURES = [
  "Modern high-speed intelligent passenger elevators",
  "100% power backup with dual redundancy",
  "Sophisticated centralized HVAC system",
  "Dedicated multi-level parking complex",
] as const;

export function CommercialPortfolio() {
  return (
    <section
      aria-labelledby="commercial-portfolio-title"
      className="bg-[#f6f8fb] py-[clamp(56px,7vw,88px)] text-[#101828]"
    >
      <div className="site-pad mx-auto grid max-w-[900px] items-start gap-8 md:grid-cols-[0.55fr_1fr]">
        <aside>
          <h2
            id="commercial-portfolio-title"
            className="mb-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#59718e]"
          >
            Commercial Portfolio
          </h2>

          <ul className="space-y-3">
            <li className="rounded-xl bg-[#101a2e] px-4 py-4 text-white shadow-[0_12px_28px_rgba(16,24,40,0.12)]">
              <span className="inline-flex rounded-full bg-[#dfb52f] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-white">
                Completed
              </span>
              <h3 className="mt-1 text-sm font-semibold">
                FirstMeta Corporate Tower
              </h3>
              <p className="mt-0.5 text-[11px] text-white/70">OMR, Chennai</p>
            </li>
            <li className="rounded-xl border border-[#e7ebf1] bg-white px-4 py-4 shadow-[0_8px_24px_rgba(16,24,40,0.035)]">
              <span className="inline-flex rounded-full bg-[#fbf2d8] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#b58a17]">
                Under Construction
              </span>
              <h3 className="mt-1 text-sm font-semibold text-[#101828]">
                Meta Hub Tech Park
              </h3>
              <p className="mt-0.5 text-[11px] text-[#64748b]">
                Guindy, Chennai
              </p>
            </li>
          </ul>

          <div className="mt-5 rounded-xl bg-[#172338] p-5 text-white shadow-[0_12px_28px_rgba(16,24,40,0.12)]">
            <h3 className="text-sm font-semibold">Partner with FirstMeta</h3>
            <p className="mt-3 text-xs leading-[1.55] text-white/80">
              Have an upcoming corporate infrastructure requirement? Let&apos;s
              discuss a custom design-build partnership.
            </p>
            <ContactModalTrigger
              className="mt-4 inline-flex min-h-9 w-full items-center justify-center rounded-md bg-[#dfb52f] px-3 text-[10px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#cda321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#172338]"
            >
              Initiate Consultation
            </ContactModalTrigger>
          </div>
        </aside>

        <article className="rounded-2xl bg-white p-5 shadow-[0_12px_36px_rgba(16,24,40,0.045)] sm:p-6">
          <figure className="relative aspect-[1.75] overflow-hidden rounded-lg bg-[#dfe5e8]">
            <Image
              src={withBasePath("/media/commercial.png")}
              alt="Illuminated commercial office tower at night"
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
            />
            <figcaption className="absolute left-3 top-3 rounded-full border border-[#d4a62a] bg-[#101a2e]/95 px-3 py-1.5 text-[10px] font-semibold text-[#e2bd46]">
              LEED Gold Certified
            </figcaption>
          </figure>

          <ul
            aria-label="Project details"
            className="mt-4 flex flex-wrap gap-2 text-[10px] text-[#475569]"
          >
            <li className="rounded bg-[#f5f7fa] px-2.5 py-1.5">
              Area: 45,000 Sq.Ft.
            </li>
            <li className="rounded bg-[#f5f7fa] px-2.5 py-1.5">
              Floors: Stilt + 8 Floors
            </li>
            <li className="rounded bg-[#f5f7fa] px-2.5 py-1.5">
              Location: OMR, Chennai
            </li>
          </ul>

          <h2 className="mt-5 text-[clamp(22px,2.4vw,27px)] font-bold leading-tight tracking-[-0.035em] text-[#101828]">
            FirstMeta Corporate Tower
          </h2>
          <div className="mt-3 h-0.5 w-10 bg-[#dfb52f]" />
          <p className="mt-4 text-xs leading-[1.65] text-[#334155] sm:text-[13px]">
            A grade-A corporate hub featuring an energy-efficient double-glazed
            glass curtain wall, open-plan flexible floorplates, premium
            conference facilities, and advanced integrated building management
            services.
          </p>

          <h3 className="mt-5 text-sm font-semibold text-[#101828]">
            Key Infrastructure Features
          </h3>
          <ul className="mt-3 space-y-2.5">
            {INFRASTRUCTURE_FEATURES.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs leading-5 text-[#334155]"
              >
                <span aria-hidden="true" className="mt-px text-[#dfb52f]">
                  ✦
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <ContactModalTrigger
              className="inline-flex min-h-9 items-center justify-center rounded-sm bg-[#101a2e] px-4 text-[10px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#1d2b45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb52f] focus-visible:ring-offset-2"
            >
              Request Structural Pitch
            </ContactModalTrigger>
            <a
              href="mailto:info@firstmetainfra.com?subject=Commercial%20Project%20Enquiry"
              className="inline-flex min-h-9 items-center justify-center rounded-sm border border-[#dfb52f] px-4 text-[10px] font-bold uppercase tracking-wide text-[#b58a17] transition-colors hover:bg-[#fbf6e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb52f] focus-visible:ring-offset-2"
            >
              Email Commercial Team
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
