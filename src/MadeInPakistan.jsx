import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, ChevronDown, Info } from "lucide-react";
import researchSources from "./data/researchSources";

const thermocoupleConstructions = [
  {
    title: "General-purpose thermocouple",
    subtitle: "Probe assembly",
    details: "Two dissimilar conductors meet at a measuring junction inside an insulated probe assembly. Sheath, junction style, insertion length and termination are selected for the installation. Confirm the thermocouple letter type and materials against the process conditions.",
  },
  {
    title: "Mineral-insulated thermocouple",
    subtitle: "Sheathed construction",
    details: "Thermoelement wires are separated by compacted mineral insulation inside a metal sheath. This compact construction protects the conductors and can suit routed or space-constrained installations. Confirm sheath alloy, diameter, bend radius, junction and rated conditions for the application.",
  },
  {
    title: "High-temperature thermocouple",
    subtitle: "Elevated-temperature service",
    details: "A suitable thermoelement is paired with a protective tube or sheath selected for elevated-temperature service. The design depends on process temperature, atmosphere, contamination and exposure time. Verify the complete assembly's continuous and intermittent ratings before selection.",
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

const pt100AccuracyClasses = [
  { name: "Class AA", tolerance: "±(0.10 + 0.0017 × |t|) °C" },
  { name: "Class A", tolerance: "±(0.15 + 0.0020 × |t|) °C" },
  { name: "Class B", tolerance: "±(0.30 + 0.0050 × |t|) °C" },
  { name: "Class C", tolerance: "±(0.60 + 0.0100 × |t|) °C" },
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

const TypeDisclosure = ({ id, title, subtitle, details, isOpen, onToggle, headingLevel = 3 }) => (
  <article className="rounded-xl border border-slate-200 bg-slate-50">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={`${id}-details`}
      className="flex w-full items-center justify-between gap-3 p-4 text-left"
    >
      <span>
        <span role="heading" aria-level={headingLevel} className="block text-lg font-bold text-slate-950">{title}</span>
        <span className="mt-1 block text-sm text-slate-600">{subtitle}</span>
      </span>
      <ChevronDown className={`shrink-0 text-amber-700 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} size={18} />
    </button>
    <AnimatedPanel id={`${id}-details`} open={isOpen}>
      <p className="px-4 pb-4 text-sm leading-7 text-slate-700">{details}</p>
    </AnimatedPanel>
  </article>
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
    <h1 className="sr-only">Made in Pakistan</h1>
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
                <span className="mt-2 block text-sm leading-6 text-slate-600">Explore probe constructions and standardized letter types.</span>
              </span>
              <ChevronDown className={`shrink-0 text-amber-700 transition-transform duration-300 ${openSection === "thermocouples" ? "rotate-180" : ""}`} />
            </button>
            <AnimatedPanel id="thermocouple-types-panel" open={openSection === "thermocouples"}>
              <div className="grid gap-3 px-6 pb-6 md:grid-cols-2 md:px-8 md:pb-8">
                <p className="text-sm leading-7 text-slate-600 md:col-span-2">
                  Browse common probe constructions and standardized thermocouple letter types. Select the complete sensor based on process temperature, atmosphere, construction and instrument compatibility.
                </p>
                <div className="space-y-3 md:col-span-2">
                  <h3 className="text-lg font-semibold text-slate-950">Probe constructions</h3>
                  <div className="grid gap-3 md:grid-cols-2">
                    {thermocoupleConstructions.map((item) => {
                      const itemId = `thermocouple-construction-${item.title.replaceAll(" ", "-")}`;
                      const isOpen = openType === itemId;
                      return (
                        <TypeDisclosure
                          key={item.title}
                          id={itemId}
                          title={item.title}
                          subtitle={item.subtitle}
                          details={item.details}
                          isOpen={isOpen}
                          onToggle={() => toggleType(itemId)}
                          headingLevel={4}
                        />
                      );
                    })}
                  </div>
                </div>
                <div className="space-y-3 md:col-span-2">
                  <h3 className="text-lg font-semibold text-slate-950">Standardized letter types</h3>
                  <p className="text-sm leading-7 text-slate-600">
                    Letter types identify the thermoelement materials; they are separate from probe construction.
                  </p>
                </div>
                {thermocoupleTypes.map((item) => {
                  const itemId = `thermocouple-type-${item.type}`;
                  const isOpen = openType === itemId;
                  return (
                    <TypeDisclosure
                      key={item.type}
                      id={itemId}
                      title={`Type ${item.type}`}
                      subtitle={item.family}
                      details={item.details}
                      isOpen={isOpen}
                      onToggle={() => toggleType(itemId)}
                      headingLevel={4}
                    />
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
                <span className="mt-2 block text-sm leading-6 text-slate-600">Explore wiring configurations and accuracy classes.</span>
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
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="text-xl font-semibold text-slate-950">IEC 60751 accuracy classes</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Common Pt100 tolerance classes are shown below. In each formula, <i>t</i> is temperature in °C and |t| is its absolute value; the result is the permitted sensor deviation.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {pt100AccuracyClasses.map((item) => (
                      <article key={item.name} className="rounded-xl bg-slate-50 p-4">
                        <h4 className="font-bold text-slate-950">{item.name}</h4>
                        <p className="mt-2 font-mono text-sm text-slate-700">{item.tolerance}</p>
                      </article>
                    ))}
                  </div>
                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    These are sensor tolerance limits; transmitter, wiring and installation errors are additional. Usable temperature ranges depend on sensor construction and manufacturer, so check the approved datasheet for the specific probe.
                  </p>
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
