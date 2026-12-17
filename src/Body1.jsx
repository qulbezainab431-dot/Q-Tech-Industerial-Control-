import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Body1 = () => {
  return (
    <section className="relative min-h-[620px] overflow-hidden bg-slate-950 text-white">
      <img
        src="/Bodyi.jpeg"
        alt="Industrial instrumentation and control equipment"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,.96)_0%,rgba(2,6,23,.82)_48%,rgba(2,6,23,.28)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(2,6,23,.75)_0%,transparent_42%)]" />

      <div className="relative mx-auto flex min-h-[620px] max-w-[1440px] items-center px-5 py-20 md:px-8">
        <div className="max-w-3xl">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-amber-400 md:text-sm">
            <span className="h-px w-10 bg-amber-400" />
            Industrial measurement & control
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
            Precision solutions for
            <span className="block text-amber-400"> demanding industries.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-slate-200 md:text-lg md:leading-8">
            Reliable instrumentation, calibration, inspection and automation
            solutions engineered to keep your operations accurate and efficient.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/products/Humidity%20%26%20Temperature%20Devices"
              className="inline-flex items-center justify-center gap-3 rounded-md bg-amber-400 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-white"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-md border border-white/30 bg-white/5 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-slate-950"
            >
              <Phone size={17} />
              Talk to an Expert
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-slate-950/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 md:grid-cols-4 md:px-8">
          {[
            ["Precision", "Accurate measurement"],
            ["Reliable", "Built for industry"],
            ["Technical", "Expert support"],
            ["Solutions", "End-to-end service"],
          ].map(([title, detail], index) => (
            <div
              key={title}
              className={`py-5 md:px-6 ${index > 0 ? "border-l border-white/10" : ""}`}
            >
              <p className="text-sm font-bold text-white">{title}</p>
              <p className="mt-1 text-xs text-slate-400">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Body1
