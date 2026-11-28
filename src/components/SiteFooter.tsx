import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { withBasePath } from "@/lib/site-paths";

const QUICK_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Our Services", href: "/#services" },
  { label: "Software", href: "/#software" },
  { label: "Contact", href: "#contact" },
];

const HOURS = [
  { day: "Monday - Friday", hours: "09:00 am - 05:00 pm" },
  { day: "Saturday", hours: "09:00 am - 05:00 pm" },
  { day: "Sunday", hours: "Closed" },
];

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-black font-sans text-white"
    >
      <div className="mx-auto grid max-w-[1600px] gap-10 px-[clamp(24px,6vw,96px)] py-14 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.35fr_0.7fr_1.2fr_1fr] lg:py-16">
        <div>
          <Link
            href="/#home"
            className="inline-flex max-w-[360px] items-center gap-4 font-semibold uppercase leading-[1.4] tracking-[0.12em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Image
              src={withBasePath("/media/firstmeta-logo.jpg")}
              alt=""
              width={64}
              height={64}
              className="h-14 w-14 shrink-0 rounded-full object-cover sm:h-16 sm:w-16"
            />
            <span>
              <span className="block text-[22px] sm:text-[26px]">
                FIRSTMETA™
              </span>
              <span className="block text-[14px] leading-snug sm:text-[16px]">
                Infrastructure Solutions
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-[430px] text-sm leading-7 text-white/60">
            Dedicated to designing and constructing beautifully designed new
            homes and providing top-tier infrastructure solutions to build
            better communities.
          </p>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="text-base font-semibold text-white">Quick Links</h2>
          <span
            aria-hidden="true"
            className="mt-3 block h-[3px] w-10 bg-white"
          />
          <ul className="mt-7 flex flex-col gap-4">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-base font-semibold text-white">Contact Info</h2>
          <span
            aria-hidden="true"
            className="mt-3 block h-[3px] w-10 bg-white"
          />
          <address className="mt-7 flex flex-col gap-5 not-italic">
            <p className="flex items-start gap-3 text-sm leading-6 text-white/60">
              <MapPin
                aria-hidden="true"
                size={19}
                className="mt-0.5 shrink-0 text-white"
              />
              <span>
                FIRSTMETA™ INFRASTRUCTURE SOLUTIONS Pvt Ltd,
                <br />
                Chennai
              </span>
            </p>
            <a
              href="mailto:info@firstmetainfra.com"
              className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Mail
                aria-hidden="true"
                size={19}
                className="shrink-0 text-white"
              />
              info@firstmetainfra.com
            </a>
            <a
              href="https://api.whatsapp.com/send/?phone=917760487250&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle
                aria-hidden="true"
                size={19}
                className="shrink-0 text-white"
              />
              WhatsApp Us
            </a>
          </address>
        </div>

        <div>
          <h2 className="text-base font-semibold text-white">Working Hours</h2>
          <span
            aria-hidden="true"
            className="mt-3 block h-[3px] w-10 bg-white"
          />
          <dl className="mt-6">
            {HOURS.map(({ day, hours }) => (
              <div
                key={day}
                className="flex justify-between gap-3 border-b border-white/10 py-4 text-sm"
              >
                <dt className="text-white">{day}:</dt>
                <dd className="text-right text-white/60">{hours}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm italic text-white/70">
            Closed on Major Holidays
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#080808]">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-4 px-[clamp(24px,6vw,96px)] py-5 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            Copyright © {new Date().getFullYear()} FIRSTMETA™ INFRASTRUCTURE
            SOLUTIONS - All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
