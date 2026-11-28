const SPECIFICATION_GROUPS = [
  {
    title: "Foundation & Integrity",
    items: [
      "RCC framed structure",
      "Wire-cut red brick walls",
      "External weather-shield finish",
    ],
  },
  {
    title: "The Entry Experience",
    items: [
      "Teak wood frames & natural walnut veneered panels",
      "Fenesta / Saint-Gobain UPVC windows",
      "Yale / Dorset precision locks",
      "Hormann Shakti steel doors",
    ],
  },
  {
    title: "The Aesthetic Polish",
    items: [
      "RAK / Somany / Kajaria 4×2 vitrified flooring",
      "Birla wall-care putty & Dulux ICI Premium Emulsion",
      "False ceiling for top floor",
    ],
  },
  {
    title: "Culinary Excellence",
    items: [
      "Black granite countertops with Carysil sinks",
      "Jaquar / Kohler CP fittings",
      "Ceramic / printed tile backsplashes",
      "Customized power mapping for all appliances",
    ],
  },
  {
    title: "Personal Wellness",
    items: [
      "Jaquar / Kohler concealed thermostats & spouts",
      "Concealed wall-mount EWCs",
      "Countertop / wall-hung wash basins",
      "Non-skid flooring with floor-to-ceiling ceramic wall tiles",
    ],
  },
  {
    title: "Resilient Elements",
    items: [
      "S-Rail SS handrails",
      "Thermatek / Kerala pressed-tile terrace waterproofing",
      "PCI pest control",
    ],
  },
  {
    title: "Smart Systems",
    items: [
      "Panasonic / Havells / Legrand modular switches",
      "FRLS fire-retardant wiring",
      "Automated lift infrastructure",
      "Integrated Dish TV network",
      "Comprehensive inverter wiring",
    ],
  },
  {
    title: "Secure Infrastructure",
    items: [
      "Continuous CCTV surveillance with recording",
      "Earth leakage circuit breakers for ultimate safety",
      "Covered reserved car parking",
    ],
  },
  {
    title: "Sustainable Utilities",
    items: [
      "Dual water infrastructure (metro water sump + dedicated borewell)",
      "Robust rainwater harvesting",
      "Integrated common areas",
    ],
  },
] as const;

export function ResidentialSpecifications() {
  return (
    <section
      aria-labelledby="residential-specifications-title"
      className="bg-[#f7f7f4] py-[clamp(56px,7vw,96px)] text-[#111827]"
    >
      <div className="site-pad mx-auto max-w-[1000px]">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b58a17]">
            Specifications
          </p>
          <h2
            id="residential-specifications-title"
            className="mt-4 font-serif text-[clamp(30px,2.6vw,40px)] font-semibold leading-[1.08] tracking-[-0.035em]"
          >
            Built with brands you trust.
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-sm leading-6 text-[#475569] sm:text-[15px] sm:leading-7">
            Top quality material integration ensuring absolute performance
            safety and luxury texture.
          </p>
        </header>

        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {SPECIFICATION_GROUPS.map((group) => (
            <article
              key={group.title}
              className="h-full rounded-[22px] border border-[#dce4ef] bg-white p-5 shadow-[0_16px_44px_rgba(15,23,42,0.035)] sm:p-6"
            >
              <h3 className="font-serif text-lg font-semibold leading-tight tracking-[-0.025em] sm:text-xl">
                {group.title}
              </h3>
              <div className="mt-5 border-t border-[#dce4ef]" />
              <ul className="mt-5 space-y-4">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-6 text-[#334155]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[#b58a17]"
                    >
                      ✦
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
