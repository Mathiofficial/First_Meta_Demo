"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV = [
  { label: "Product", href: "/#product" },
  { label: "How it works", href: "/#how" },
  { label: "Community", href: "/#community" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 h-[68px] transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.12] bg-black/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <div className="site-frame flex h-full items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <BrandMark />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="#"
            className="text-sm text-white/60 transition-colors hover:text-white"
          >
            Sign in
          </Link>
          <Link
            href="#"
            className="inline-flex h-[38px] items-center rounded-full bg-white px-5 text-sm font-medium text-black transition-opacity hover:opacity-80"
          >
            Start free
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex h-10 w-10 items-center justify-center text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/[0.12] bg-black/95 backdrop-blur-xl md:hidden">
          <div className="site-frame flex flex-col gap-0 py-4">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/[0.08] py-3.5 text-sm text-white/70 transition-colors hover:text-white"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="#"
                className="inline-flex h-[46px] items-center justify-center rounded-full bg-white text-sm font-medium text-black"
              >
                Start free
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
