import Link from "next/link";

export function BigCTA() {
  return (
    <section
      id="contact"
      className="site-pad border-t border-white/[0.12] py-[clamp(64px,8vw,120px)]"
    >
      <h2
        className="reveal font-heading font-semibold leading-[0.95] tracking-[-0.055em] text-white"
        style={{ fontSize: "clamp(52px, 10vw, 156px)" }}
      >
        See your plan
        <br />
        as a home.
      </h2>
      <div className="reveal mt-10 flex flex-wrap gap-2.5">
        <Link
          href="#"
          className="inline-flex h-[46px] items-center rounded-full bg-white px-6 text-sm font-medium text-black transition-opacity hover:opacity-80"
        >
          Start free
        </Link>
        <Link
          href="#"
          className="inline-flex h-[46px] items-center rounded-full border border-white/30 px-6 text-sm text-white transition-colors hover:border-white/60"
        >
          Read the guide
        </Link>
      </div>
    </section>
  );
}
