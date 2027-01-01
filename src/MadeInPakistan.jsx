import { Link } from "react-router-dom";
import { ArrowRight, Factory, Info } from "lucide-react";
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
  ["B", "Platinum-rhodium family"],
  ["E", "Base-metal family"],
  ["J", "Base-metal family"],
  ["K", "Base-metal family"],
  ["N", "Base-metal family"],
  ["R", "Platinum-rhodium family"],
  ["S", "Platinum-rhodium family"],
  ["T", "Base-metal family"],
];

const Pt100WiringDiagram = ({ wires, title, description }) => (
  <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <h3 className="text-lg font-bold text-slate-950">{title}</h3>
    <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{description}</p>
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
    <p className="mt-3 text-xs leading-5 text-slate-500">Conceptual wiring only; use the selected transmitter or instrument terminal diagram.</p>
  </article>
);

const MadeInPakistan = () => (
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
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Thermocouple reference</p>
          <h2 className="mt-2 text-3xl font-semibold">Common standardized letter types</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Type letters identify defined thermoelement combinations. Type alone is not enough to select a probe: confirm temperature range, atmosphere, sheath and accuracy from a product datasheet.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {thermocoupleTypes.map(([type, family]) => (
            <div key={type} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-2xl font-bold text-slate-900">Type {type}</p>
              <p className="mt-1 text-sm text-slate-600">{family}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <img src="/assets/industrial/thermocouple.svg" alt="Illustration of a sheathed thermocouple probe; not a product photograph" className="w-full rounded-2xl" loading="lazy" />
          <img src="/assets/industrial/mineral-insulated-thermocouple.svg" alt="Illustrative cutaway of a mineral-insulated thermocouple; not to scale" className="w-full rounded-2xl" loading="lazy" />
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">PT100 connection concepts</p>
        <h2 className="mt-2 text-3xl font-semibold">2-wire, 3-wire and 4-wire</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">The Pt100 element has a nominal 100 Ω resistance at 0 °C. Additional wires help an instrument account for lead resistance. These are conceptual diagrams, not terminal pinouts.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        <Pt100WiringDiagram title="2-wire connection" description="The same pair of leads carries the measurement. Lead resistance adds to the measured resistance." wires={[
          { label: "A", color: "#c56b45" }, { label: "B", color: "#367fa1" },
        ]} />
        <Pt100WiringDiagram title="3-wire connection" description="A third lead enables common bridge measurement methods to compensate lead resistance when the leads are appropriately matched." wires={[
          { label: "A", color: "#c56b45" }, { label: "A′", color: "#d49d45" }, { label: "B", color: "#367fa1" },
        ]} />
        <Pt100WiringDiagram title="4-wire connection" description="Separate force and sense leads enable the instrument to reduce the effect of lead resistance in the measurement." wires={[
          { label: "Force A", color: "#c56b45" }, { label: "Sense A", color: "#d49d45" }, { label: "Sense B", color: "#367fa1" }, { label: "Force B", color: "#557b5d" },
        ]} />
      </div>
      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h3 className="flex items-center gap-2 font-bold"><Info size={18} /> Designations to confirm before listing</h3>
        <p className="mt-2 text-sm leading-7 text-slate-700">Pt50, Pt200 and Pt500 are shown here only as unverified terms from the brief. They may refer to nominal platinum resistance values at a reference temperature in some product contexts, but their exact meaning, standard, curve and Q-Tech availability have not been established. Only the Pt100 description above is published as a verified designation; please confirm the others with the technical team.</p>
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

export default MadeInPakistan;
