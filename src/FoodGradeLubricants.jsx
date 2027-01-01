import { Link } from "react-router-dom";
import { ArrowRight, Info, PackageCheck } from "lucide-react";
import researchSources from "./data/researchSources";

const FoodGradeLubricants = () => (
  <main className="min-h-screen bg-slate-50 text-slate-900">
    <section className="bg-slate-950 px-5 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.2fr_.8fr]">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-amber-400">Product range</p>
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Food Grade Lubricants</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">Lubricants intended for equipment used in food and beverage environments must be selected for the application, lubricant type, incidental-contact risk and applicable site requirements.</p>
          <p className="mt-5 rounded-lg border border-amber-300/30 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100">No registration, food-safety certification, product availability or suitability is claimed on this page. Verify the exact lubricant and documentation before use.</p>
        </div>
        <img src="/assets/industrial/food-grade-lubricant.svg" alt="Unbranded illustration of a lubricant container; not a product photograph" className="w-full rounded-2xl" />
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
        <div className="rounded-2xl bg-white p-7 shadow-sm">
          <PackageCheck size={30} className="text-amber-600" />
          <h2 className="mt-4 text-2xl font-semibold">Select against the process</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">Confirm base oil, viscosity grade, operating temperature, equipment compatibility and the specific product documentation. Where food-contact registration is required, verify the exact product and use category in the relevant official register.</p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-7">
          <h2 className="flex items-center gap-2 text-xl font-bold"><Info size={20} /> Product details awaiting confirmation</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">The request mentions “Androl USA”. The official manufacturer site uses the spelling “Anderol” and describes food-grade lubricants for compressors and pumps, gears and bearings, chains, hydraulics and greases. Whether that is the intended “Androl USA” brand is not confirmed.</p>
        </div>
      </div>

      <div className="mt-14">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Brands</p>
        <h2 className="mt-2 text-3xl font-semibold">Androl USA <span className="text-lg font-medium text-slate-500">(name pending confirmation)</span></h2>
        <div className="mt-6 grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[280px_1fr] md:p-8">
          <img src="/assets/industrial/food-grade-lubricant.svg" alt="Unbranded food-grade lubricant illustration, not an Androl USA product photograph" className="w-full rounded-xl" loading="lazy" />
          <div>
            <p className="leading-7 text-slate-600">Anderol's official site lists food-grade lubricant offerings across compressors and pumps, gears and bearings, chains, hydraulics and greases. Specific product names, lubricant grades, technical properties, registrations, catalog images and any Q-Tech supply relationship are intentionally not attributed until the requested brand identity and source material are confirmed.</p>
            <p className="mt-4 rounded-lg bg-slate-100 p-4 text-sm leading-6 text-slate-700">Please provide or approve: official brand spelling, product range, current technical data sheets, safety data sheets, registration details (if applicable), and permission to use product photographs or logos.</p>
            <a href="https://www.anderol.com/" target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-semibold text-sky-800 underline">Check Anderol manufacturer site (spelling not confirmed)</a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-slate-200 pt-8">
        <h2 className="font-semibold">Research references</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {researchSources.slice(7).map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer" className="font-semibold text-sky-800 underline">{source.name}</a>
              <span className="block text-slate-600">{source.note}</span>
            </li>
          ))}
        </ul>
      </div>
      <Link to="/contact" className="mt-10 inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 font-bold text-white hover:bg-amber-400 hover:text-slate-950">Ask about product documentation <ArrowRight size={17} /></Link>
    </section>
  </main>
);

export default FoodGradeLubricants;
