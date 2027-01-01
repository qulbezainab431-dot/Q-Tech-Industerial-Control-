import { useNavigate } from "react-router-dom";

const cards = [
  {
    image: "/assets/industrial/pressure-transmitter.svg",
    title: "PRESSURE TRANSMITTERS",
    category: "Pressure Transmitters",
  },
  {
    image: "/assets/industrial/portable-flow-meter.svg",
    title: "PORTABLE FLOW METERS",
    category: "Portable Flow Meters",
  },
  {
    image: "/assets/industrial/thermocouple.svg",
    title: "THERMOCOUPLES & PT100",
    category: "Thermocouples & PT100",
  },
  {
    image: "/assets/industrial/pt100.svg",
    title: "DIGITAL TEMPERATURE SENSORS",
    category: "Digital Temperature Sensors",
  },
  {
    image: "/assets/industrial/signal-converter.svg",
    title: "SIGNAL CONVERTERS",
    category: "Signal Converters",
  },
  {
    image: "/assets/industrial/temperature-transmitter.svg",
    title: "TM TRANSMITTERS",
    category: "TM Transmitters",
  },
];

const Grid = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-slate-100 px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-amber-600">
              Product portfolio
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Solutions for every application
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600 md:text-base">
            Explore industrial instruments and components selected for
            accuracy, durability and dependable performance.
          </p>
        </div>
        <p className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-slate-700">
          Pending confirmation: Signal Converter versus Temperature Transmitter category naming, and whether “thermometer order” means an enquiry or an online ordering feature. No thermometer ordering workflow has been added.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => (
          <button
            key={index}
            type="button"
            onClick={() =>
              navigate(`/products/${encodeURIComponent(card.category)}`)
            }
            className="group relative flex min-h-[300px] items-end overflow-hidden rounded-lg bg-slate-200 text-left shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl"
            aria-label={`Explore ${card.title}`}
          >
            <img src={card.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(2,6,23,.92)_0%,rgba(2,6,23,.05)_72%)] transition duration-500 group-hover:bg-[linear-gradient(0deg,rgba(2,6,23,.96)_0%,rgba(2,6,23,.18)_72%)]" />
            <div className="relative z-10 w-full p-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="text-xl font-bold text-white md:text-2xl">
                {card.title}
              </h3>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition group-hover:text-amber-400">
                View category <span aria-hidden="true">→</span>
              </span>
            </div>
          </button>
        ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <button type="button" onClick={() => navigate("/made-in-pakistan")} className="flex items-center justify-between gap-4 rounded-xl bg-slate-950 p-6 text-left text-white transition hover:bg-slate-800">
            <span><span className="block text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Local range</span><span className="mt-2 block text-xl font-semibold">Made in Pakistan</span></span>
            <span aria-hidden="true" className="text-2xl text-amber-400">→</span>
          </button>
          <button type="button" onClick={() => navigate("/food-grade-lubricants")} className="flex items-center justify-between gap-4 rounded-xl border border-slate-300 bg-white p-6 text-left text-slate-950 transition hover:border-amber-400">
            <span><span className="block text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Industrial maintenance</span><span className="mt-2 block text-xl font-semibold">Food Grade Lubricants</span></span>
            <span aria-hidden="true" className="text-2xl text-amber-700">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Grid;