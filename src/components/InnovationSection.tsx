export function InnovationSection() {
  return (
    <section
      id="innovation"
      aria-labelledby="innovation-title"
      className="relative isolate overflow-hidden bg-[#fafaf9] text-[#111827]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 88% 20%, rgba(212,166,42,.08), transparent 28%), radial-gradient(ellipse at 10% 85%, rgba(16,76,60,.045), transparent 30%)",
        }}
      />
      <div className="site-pad mx-auto flex min-h-[390px] max-w-[1440px] flex-col items-center justify-center py-[clamp(72px,10vw,136px)] text-center sm:min-h-[470px]">
        <p className="reveal text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
          Innovation &amp; Tech
        </p>
        <h2
          id="innovation-title"
          className="reveal mt-5 max-w-[1100px] font-heading text-balance text-[clamp(34px,5.2vw,64px)] font-semibold leading-[1.08] tracking-[-0.045em]"
        >
          Software, Solutions &amp; Development
        </h2>
        <span
          aria-hidden="true"
          className="reveal mt-7 h-[3px] w-16 bg-gold"
        />
        <p className="reveal mt-9 max-w-[960px] text-[15px] leading-7 text-[#64748b] sm:text-lg sm:leading-8">
          Beyond infrastructure, we empower businesses with cutting-edge
          technology and tailored digital ecosystems. Our solutions bridge the
          gap between physical operations and digital excellence.
        </p>
      </div>
    </section>
  );
}
