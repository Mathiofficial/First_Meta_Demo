const FACILITIES = [
  "Automatic passenger lift",
  "CCTV surveillance network",
  "Covered car parks + EV charging wiring",
  "Rainwater harvesting layouts",
  "Borewell + Metro water sumps",
  "Landscaped common compound areas",
] as const;

export function ResidentialFacilities() {
  return (
    <section
      aria-labelledby="residential-facilities-title"
      className="bg-[#f7f7f4] py-[clamp(56px,7vw,96px)] text-[#082c25]"
    >
      <div className="site-pad mx-auto max-w-[1000px]">
        <div className="mx-auto max-w-[900px] rounded-[26px] border border-dashed border-[#bfd8d1] bg-[#e6f4f0] px-5 py-10 text-center sm:px-8 sm:py-12 lg:px-12">
          <h2
            id="residential-facilities-title"
            className="font-sans text-[clamp(24px,2.2vw,30px)] font-semibold leading-tight tracking-[-0.03em]"
          >
            Beyond the apartment walls.
          </h2>
          <p className="mx-auto mt-3 max-w-[700px] text-sm leading-6 text-[#41695e] sm:text-base">
            Integrated community and structural facilities provided for all
            residents.
          </p>

          <ul className="mx-auto mt-8 flex max-w-[740px] flex-wrap justify-center gap-3">
            {FACILITIES.map((facility) => (
              <li
                key={facility}
                className="rounded-full border border-[#e4ece9] bg-white px-4 py-2.5 text-xs font-semibold leading-4 text-[#082c25] sm:px-5 sm:text-sm"
              >
                {facility}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
