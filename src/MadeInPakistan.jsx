import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, ChevronDown, Factory, Info } from "lucide-react";
import researchSources from "./data/researchSources";

const constructionFields = [
  {
    title: "Thermocouples",
    image: "/assets/industrial/thermocouple.svg",
    construction: "Two dissimilar thermoelement conductors meet at a measuring junction. A sheath, insulation and termination can be selected for the installation.",
    principle: "The temperature difference between measuring and reference junctions produces a thermoelectric voltage.",
    applications: "Furnaces, process equipment and temperature testing, subject to correct type and probe selection.",
  },
  {
    title: "Mineral-insulated thermocouples",
    image: "/assets/industrial/mineral-insulated-thermocouple.svg",
    construction: "Thermoelement conductors are separated by compacted mineral insulation inside a protective metal sheath.",
    principle: "The thermocouple junction generates a voltage related to the temperature difference at the junctions.",
    applications: "Industrial measurement locations where a sheathed probe construction is suitable for the process.",
  },
  {
    title: "High-temperature thermocouples",
    image: "/assets/industrial/thermocouple.svg",
    construction: "Thermoelement type and protective tube/sheath must be selected for the process temperature and atmosphere.",
    principle: "Thermoelectric voltage is interpreted using the selected thermocouple type's reference relationship.",
    applications: "Furnaces and heat-treatment equipment, only within the approved probe's rated conditions.",
  },
  {
    title: "PT100 temperature sensors",
    image: "/assets/industrial/pt100.svg",
    construction: "A platinum resistance element is housed in a probe assembly with a selected sheath, insulation and lead configuration.",
    principle: "The instrument infers temperature from the change in platinum element resistance.",
    applications: "Process equipment, machinery and utility systems where a compatible RTD input is available.",
  },
  {
    title: "Temperature transmitters",
    image: "/assets/industrial/temperature-transmitter.svg",
    construction: "An electronics module accepts supported temperature-sensor signals and is installed in a compatible housing or control system.",
    principle: "The transmitter conditions and converts the sensor input to its configured output.",
    applications: "Connecting compatible temperature sensors to process monitoring and control equipment.",
  },
  {
    title: "Pressure transmitters",
    image: "/assets/industrial/pressure-transmitter.svg",
    construction: "A process connection interfaces pressure with a sensing element and transmitter electronics; wetted materials depend on the selected model.",
    principle: "The sensing element responds to pressure and the instrument converts that response into an output.",
    applications: "Pressure monitoring on process equipment, pipelines and vessels, subject to medium and model compatibility.",
  },
];

const thermocoupleTypes = [
  {
    type: "B",
    family: "Platinum-rhodium family",
    details: "Type B pairs platinum-30% rhodium with platinum-6% rhodium conductors. It is intended for high-temperature measurement with compatible protection and installation. Its suitability at lower temperatures is limited, so confirm the approved operating range before selection.",
  },
  {
    type: "E",
    family: "Base-metal family",
    details: "Type E pairs nickel-chromium with copper-nickel conductors. It produces a relatively strong thermoelectric signal among common base-metal types. Select it only after checking the process atmosphere, temperature range and instrument compatibility.",
  },
  {
    type: "J",
    family: "Base-metal family",
    details: "Type J pairs an iron conductor with a copper-nickel conductor. The iron leg can be vulnerable to oxidation in some high-temperature environments. Check the process atmosphere and probe protection before choosing this type.",
  },
  {
    type: "K",
    family: "Base-metal family",
    details: "Type K pairs nickel-chromium with nickel-aluminum conductors and is widely used in industrial measurement. Conditions such as atmosphere and thermal cycling can affect sensor performance. Confirm the sheath, installation and calibration requirements for the process.",
  },
  {
    type: "N",
    family: "Base-metal family",
    details: "Type N uses Nicrosil and Nisil conductors. It is an alternative to Type K for some elevated-temperature applications where stability is important. Actual performance depends on the probe construction and operating environment.",
  },
  {
    type: "R",
    family: "Platinum-rhodium family",
    details: "Type R pairs platinum-13% rhodium with platinum. It is used for high-temperature measurement with suitable protection and instrumentation. Contamination, atmosphere and installation can affect performance, so verify the full assembly requirements.",
  },
  {
    type: "S",
    family: "Platinum-rhodium family",
    details: "Type S pairs platinum-10% rhodium with platinum. It is used in high-temperature measurement where compatible instruments and protection are provided. Confirm the application conditions and calibration needs against the approved datasheet.",
  },
  {
    type: "T",
    family: "Base-metal family",
    details: "Type T pairs copper with copper-nickel conductors and is commonly considered for lower-temperature measurements. Lead wire, reference-junction compensation and installation affect the final reading. Confirm that the sensor and instrument are configured for Type T.",
  },
];

const pt100Types = [
  {
    title: "2-wire connection",
    description: "Two leads connect the Pt100 element to the measuring instrument. The resistance of both leads adds to the measured resistance. Use only where the resulting lead error is acceptable or the instrument can account for it.",
    wires: [
      { label: "A", color: "#c56b45" },
      { label: "B", color: "#367fa1" },
    ],
  },
  {
    title: "3-wire connection",
    description: "Three leads allow common bridge measurement methods to compensate for lead resistance. This compensation assumes the relevant lead resistances are closely matched. Verify the sensor wiring and instrument input are compatible.",
    wires: [
      { label: "A", color: "#c56b45" },
      { label: "A′", color: "#d49d45" },
      { label: "B", color: "#367fa1" },
    ],
  },
  {
    title: "4-wire connection",
    description: "Separate force and sense leads let the instrument measure voltage at the element while reducing the effect of lead resistance. This arrangement provides the strongest lead-resistance compensation of these common configurations. Follow the instrument terminal diagram when connecting it.",
    wires: [
      { label: "Force A", color: "#c56b45" },
      { label: "Sense A", color: "#d49d45" },
      { label: "Sense B", color: "#367fa1" },
      { label: "Force B", color: "#557b5d" },
    ],
  },
];

const AnimatedPanel = ({ id, open, children }) => (
  <div
    id={id}
    aria-hidden={!open}
    inert={!open}
    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
    }`}
  >
    <div className="min-h-0 overflow-hidden">{children}</div>
  </div>
);

const Pt100WiringDiagram = ({ wires, title }) => (
  <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <h3 className="text-lg font-bold text-slate-950">{title}</h3>
    <p className="mt-2 text-sm leading-6 text-slate-600">Conceptual wiring only; use the selected transmitter or instrument terminal diagram.</p>
    <svg viewBox="0 0 360 150" role="img" aria-label={`${title} conceptual PT100 connection diagram`} className="mt-4 w-full">
      <rect x="0" y="0" width="360" height="150" rx="14" fill="#f1f5f8" />
      <text x="20" y="29" fill="#496173" fontSize="12" fontFamily="Arial">RTD input</text>
      <text x="249" y="29" fill="#496173" fontSize="12" fontFamily="Arial">PT100 element</text>
      <rect x="22" y="42" width="88" height="84" rx="9" fill="#21364a" />
      <text x="66" y="89" textAnchor="middle" fill="#ffffff" fontSize="12" fontFamily="Arial">instrument</text>
      <rect x="267" y="59" width="60" height="50" rx="7" fill="#fff" stroke="#21364a" strokeWidth="3" />
      <path d="M282 96l15-24 15 24 10-18" fill="none" stroke="#d49025" strokeWidth="3" />
      {wires.map((wire, index) => {
        const startY = 54 + index * (72 / Math.max(wires.length - 1, 1));
        const endpoint = wires.length === 2
          ? (index === 0 ? { x: 267, y: 70 } : { x: 327, y: 98 })
          : wires.length === 3
            ? (index < 2 ? { x: 267, y: index === 0 ? 70 : 98 } : { x: 327, y: 98 })
            : (index < 2 ? { x: 267, y: index === 0 ? 70 : 98 } : { x: 327, y: index === 2 ? 70 : 98 });
        return (
          <g key={wire.label}>
            <path d={`M110 ${startY}H183V${endpoint.y}H${endpoint.x}`} fill="none" stroke={wire.color} strokeWidth="4" />
            <text x="145" y={startY - 5} fill="#33485a" fontSize="10" fontFamily="Arial">{wire.label}</text>
          </g>
        );
      })}
      <text x="297" y="131" textAnchor="middle" fill="#496173" fontSize="10" fontFamily="Arial">resistive element</text>
    </svg>
  </article>
);

const MadeInPakistan = () => {
  const [openSection, setOpenSection] = useState("");
  const [openType, setOpenType] = useState("");

  const toggleSection = (section) => {
    setOpenSection((current) => (current === section ? "" : section));
    setOpenType("");
  };

  const toggleType = (type) => {
    setOpenType((current) => (current === type ? "" : type));
  };

  return (
  <main className="min-h-screen bg-slate-50 text-slate-900">
    <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white md:px-8 md:py-28">
      <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full border-[44px] border-white/5" />
      <div className="relative mx-auto max-w-6xl">
        <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-amber-400">
          <Factory size={17} /> Local manufacturing range
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">Made in Pakistan</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
          Thermocouple and resistance-temperature products, plus temperature and pressure transmitters, are presented here as the locally manufactured range requested for Q-Tech.
        </p>
        <p className="mt-5 max-w-3xl rounded-lg border border-amber-300/30 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100">
          Manufacturing status, exact product availability, approved specifications and any conformity claims must be checked with the Q-Tech technical team before publication as product commitments.
        </p>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Range overview</p>
        <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Sensors built around the process</h2>
        <p className="mt-4 max-w-3xl leading-7 text-slate-600">Descriptions below explain general construction and operating principles. Numeric specifications are intentionally left for approved Q-Tech product datasheets.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {constructionFields.map((item) => (
          <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold">{item.title}</h3>
            <img src={item.image} alt={`${item.title} illustration; not a product photograph`} className="mt-4 w-full rounded-xl" loading="lazy" />
            <dl className="mt-4 space-y-4 text-sm leading-6">
              <div><dt className="font-semibold text-slate-900">Construction</dt><dd className="mt-1 text-slate-600">{item.construction}</dd></div>
              <div><dt className="font-semibold text-slate-900">Working principle</dt><dd className="mt-1 text-slate-600">{item.principle}</dd></div>
              <div><dt className="font-semibold text-slate-900">Applications</dt><dd className="mt-1 text-slate-600">{item.applications}</dd></div>
            </dl>
            <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Technical specifications: awaiting approved datasheet</p>
          </article>
        ))}
      </div>
    </section>

    <section className="bg-white px-5 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="space-y-5">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => toggleSection("thermocouples")}
              aria-expanded={openSection === "thermocouples"}
              aria-controls="thermocouple-types-panel"
              className="flex w-full items-center justify-between gap-4 p-6 text-left transition hover:bg-slate-50 md:p-8"
            >
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Explore sensor types</span>
                <span role="heading" aria-level="2" className="mt-2 block text-2xl font-semibold text-slate-950 md:text-3xl">Thermocouples</span>
                <span className="mt-2 block text-sm leading-6 text-slate-600">Open to compare common standardized letter types.</span>
              </span>
              <ChevronDown className={`shrink-0 text-amber-700 transition-transform duration-300 ${openSection === "thermocouples" ? "rotate-180" : ""}`} />
            </button>
            <AnimatedPanel id="thermocouple-types-panel" open={openSection === "thermocouples"}>
              <div className="grid gap-3 px-6 pb-6 md:grid-cols-2 md:px-8 md:pb-8">
                <p className="text-sm leading-7 text-slate-600 md:col-span-2">
                  Type letters identify different thermoelement combinations. Select a type only after checking process temperature, atmosphere, probe construction and instrument compatibility.
                </p>
                {thermocoupleTypes.map((item) => {
                  const itemId = `thermocouple-type-${item.type}`;
                  const isOpen = openType === itemId;
                  return (
                    <article key={item.type} className="rounded-xl border border-slate-200 bg-slate-50">
                      <button
                        type="button"
                        onClick={() => toggleType(itemId)}
                        aria-expanded={isOpen}
                        aria-controls={`${itemId}-details`}
                        className="flex w-full items-center justify-between gap-3 p-4 text-left"
                      >
                        <span>
                          <span role="heading" aria-level="3" className="block text-lg font-bold text-slate-950">Type {item.type}</span>
                          <span className="mt-1 block text-sm text-slate-600">{item.family}</span>
                        </span>
                        <ChevronDown className={`shrink-0 text-amber-700 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} size={18} />
                      </button>
                      <AnimatedPanel id={`${itemId}-details`} open={isOpen}>
                        <p className="px-4 pb-4 text-sm leading-7 text-slate-700">{item.details}</p>
                      </AnimatedPanel>
                    </article>
                  );
                })}
                <div className="grid gap-4 md:col-span-2 md:grid-cols-2">
                  <img src="/assets/industrial/thermocouple.svg" alt="Illustration of a sheathed thermocouple probe; not a product photograph" className="w-full rounded-xl" loading="lazy" />
                  <img src="/assets/industrial/mineral-insulated-thermocouple.svg" alt="Illustrative cutaway of a mineral-insulated thermocouple; not to scale" className="w-full rounded-xl" loading="lazy" />
                </div>
              </div>
            </AnimatedPanel>
          </section>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => toggleSection("pt100")}
              aria-expanded={openSection === "pt100"}
              aria-controls="pt100-types-panel"
              className="flex w-full items-center justify-between gap-4 p-6 text-left transition hover:bg-slate-50 md:p-8"
            >
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Explore sensor configurations</span>
                <span role="heading" aria-level="2" className="mt-2 block text-2xl font-semibold text-slate-950 md:text-3xl">PT100 Temperature Sensors</span>
                <span className="mt-2 block text-sm leading-6 text-slate-600">Open to compare 2-wire, 3-wire and 4-wire connections.</span>
              </span>
              <ChevronDown className={`shrink-0 text-amber-700 transition-transform duration-300 ${openSection === "pt100" ? "rotate-180" : ""}`} />
            </button>
            <AnimatedPanel id="pt100-types-panel" open={openSection === "pt100"}>
              <div className="space-y-4 px-6 pb-6 md:px-8 md:pb-8">
                <p className="text-sm leading-7 text-slate-600">
                  A Pt100 element has a nominal resistance of 100 Ω at 0 °C. These are wiring configurations for the same sensor type, not different platinum elements; the connection affects how lead resistance is handled.
                </p>
                <div className="grid gap-3 lg:grid-cols-3">
                  {pt100Types.map((item) => {
                    const itemId = `pt100-${item.title.replaceAll(" ", "-")}`;
                    const isOpen = openType === itemId;
                    return (
                      <article key={item.title} className="rounded-xl border border-slate-200 bg-slate-50">
                        <button
                          type="button"
                          onClick={() => toggleType(itemId)}
                          aria-expanded={isOpen}
                          aria-controls={`${itemId}-details`}
                          className="flex w-full items-center justify-between gap-3 p-4 text-left"
                        >
                          <span role="heading" aria-level="3" className="text-lg font-bold text-slate-950">{item.title}</span>
                          <ChevronDown className={`shrink-0 text-amber-700 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} size={18} />
                        </button>
                        <AnimatedPanel id={`${itemId}-details`} open={isOpen}>
                          <div className="space-y-4 px-4 pb-4">
                            <p className="text-sm leading-7 text-slate-700">{item.description}</p>
                            <Pt100WiringDiagram title={item.title} wires={item.wires} />
                          </div>
                        </AnimatedPanel>
                      </article>
                    );
                  })}
                </div>
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
                  <h3 className="flex items-center gap-2 font-bold"><Info size={18} /> Designations to confirm before listing</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">Pt50, Pt200 and Pt500 are shown here only as unverified terms from the brief. They may refer to nominal platinum resistance values at a reference temperature in some product contexts, but their exact meaning, standard, curve and Q-Tech availability have not been established. Only the Pt100 description above is published as a verified designation; please confirm the others with the technical team.</p>
                </div>
              </div>
            </AnimatedPanel>
          </section>
        </div>
      </div>
    </section>

    <section className="bg-slate-950 px-5 py-14 text-white md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold">Need a product-specific configuration?</h2>
          <p className="mt-2 text-sm text-slate-300">Send the process conditions and connection requirements for technical review.</p>
        </div>
        <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-white">Contact Q-Tech <ArrowRight size={17} /></Link>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <details>
        <summary className="cursor-pointer font-semibold text-slate-800">Research references</summary>
        <ul className="mt-4 space-y-3 text-sm">
          {researchSources.slice(0, 3).map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer" className="font-semibold text-sky-800 underline">{source.name}</a>
              <span className="block text-slate-600">{source.note}</span>
            </li>
          ))}
        </ul>
      </details>
    </section>
  </main>
  );
};

export default MadeInPakistan;
