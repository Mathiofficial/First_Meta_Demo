import { Check } from "lucide-react";

const COST_ROWS = [
  {
    unit: "Flat 01 (3 BHK Family Residence)",
    area: "1,141",
    rate: "₹22,000",
    baseCost: "₹2,51,02,000",
  },
  {
    unit: "Flat 02 (Premium 1 BHK)",
    area: "558",
    rate: "₹22,000",
    baseCost: "₹1,22,76,000",
  },
] as const;

const INCLUSIONS = [
  "Covered car parking space",
  "Designated bike parking bay",
  "EV charging wiring installed",
] as const;

export function ResidentialInvestment() {
  return (
    <section
      aria-labelledby="residential-investment-title"
      className="bg-white py-[clamp(64px,8vw,104px)] text-[#082c25]"
    >
      <div className="site-pad mx-auto max-w-[1120px]">
        <header className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#42685e]">
            Investment
          </p>
          <h2
            id="residential-investment-title"
            className="mt-4 font-serif text-[clamp(32px,3vw,44px)] font-semibold leading-tight tracking-[-0.035em]"
          >
            Cost Breakdown
          </h2>
          <p className="mx-auto mt-5 max-w-[760px] text-sm leading-6 text-[#64748b] sm:text-base">
            * Registration and stamp duty charges as per government guidelines
            at the time of sale.
            <br className="hidden sm:block" /> Overheads, registration, and
            floor-rise premium extra as applicable.
          </p>
        </header>

        <div className="mt-10 grid w-full min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <article className="min-w-0 rounded-[22px] border border-[#e1e8ed] bg-[#f8f7f4] p-5 sm:p-7 lg:p-8">
            <h3 className="font-serif text-2xl font-semibold tracking-[-0.03em]">
              Cost Breakdown
            </h3>

            <div
              aria-label="Apartment cost breakdown"
              className="mt-6 min-w-0 max-w-full overflow-x-auto overscroll-x-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b382d]"
              role="region"
              tabIndex={0}
            >
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#d9dfdd] text-[11px] font-medium uppercase tracking-[0.12em] text-[#64748b]">
                    <th scope="col" className="w-[34%] px-2 py-4">
                      Unit type
                    </th>
                    <th scope="col" className="w-[18%] px-2 py-4">
                      Area
                      <br />
                      (sq.ft.)
                    </th>
                    <th scope="col" className="w-[22%] px-2 py-4">
                      Rate (per
                      <br />
                      sq.ft.)
                    </th>
                    <th scope="col" className="w-[26%] px-2 py-4 text-right">
                      Base cost (₹)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COST_ROWS.map((row) => (
                    <tr
                      key={row.unit}
                      className="border-b border-[#e7e8e4] text-[#10231e]"
                    >
                      <th
                        scope="row"
                        className="px-2 py-4 text-left font-medium leading-6"
                      >
                        {row.unit}
                      </th>
                      <td className="px-2 py-4 font-medium">{row.area}</td>
                      <td className="px-2 py-4 font-medium">{row.rate}</td>
                      <td className="px-2 py-4 text-right font-medium">
                        {row.baseCost}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-y-2 border-[#174333] font-semibold leading-6">
                    <th colSpan={3} className="px-2 py-4 text-left">
                      Statutory Overheads (Parking, TNEB, CMWSSB, Legal, GST) -
                      Charged at Actuals
                    </th>
                    <td className="px-2 py-4 text-right">
                      Charged at Actuals
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <p className="mt-6 text-xs leading-5 text-[#64748b]">
              * Registration and stamp duty charges as per government
              guidelines at the time of sale. Overheads, registration, and
              floor-rise premium extra as applicable.
            </p>
          </article>

          <aside className="min-w-0 rounded-[22px] border border-[#d3e6e0] bg-[#e6f4f0] p-6 sm:p-8">
            <p className="inline-flex rounded-full bg-[#073629] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
              Premium inclusions
            </p>
            <h3 className="mt-5 max-w-[360px] font-serif text-[clamp(24px,2.4vw,30px)] font-semibold leading-tight tracking-[-0.03em]">
              Car &amp; Bike Parking Included
            </h3>
            <p className="mt-5 text-sm leading-6 text-[#41695e]">
              Every apartment purchase automatically includes secure covered
              car parking and designated bike parking bay in the stilt floor
              area.
            </p>
            <ul className="mt-7 space-y-4">
              {INCLUSIONS.map((inclusion) => (
                <li
                  key={inclusion}
                  className="flex items-center gap-3 text-sm font-semibold text-[#102f27]"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#073629] text-white">
                    <Check aria-hidden="true" size={14} strokeWidth={3} />
                  </span>
                  {inclusion}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
