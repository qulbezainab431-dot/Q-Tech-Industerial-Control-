import { useEffect, useState } from "react";
import { ArrowRight, Award, Building2, Factory, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const slides = [
  {
    eyebrow: "Products",
    title: "Instrumentation for demanding processes",
    description: "Explore temperature, pressure, flow and signal-conditioning solutions.",
    icon: Factory,
    action: "Explore product range",
    to: "/products/Pressure%20Transmitters",
    art: "/assets/industrial/pressure-transmitter.svg",
    alt: "Illustrative industrial pressure sensor diagram",
  },
  {
    eyebrow: "Certifications",
    title: "Documentation matters",
    description: "Approved certificates and conformity documents will be shown here once supplied and verified.",
    icon: Award,
    action: "Ask about documentation",
    to: "/contact",
    art: null,
    alt: "",
  },
  {
    eyebrow: "Distributors",
    title: "A network built on verified partnerships",
    description: "Distributor names and logos are not displayed until the relationships are confirmed.",
    icon: Building2,
    action: "Contact our team",
    to: "/contact",
    art: null,
    alt: "",
  },
];

const Body1 = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[activeSlide];
  const SlideIcon = slide.icon;

  return (
    <section className="relative min-h-[620px] overflow-hidden bg-slate-950 text-white">
      <img
        src="/Bodyi.jpeg"
        alt="Industrial instrumentation and control equipment"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,.96)_0%,rgba(2,6,23,.82)_48%,rgba(2,6,23,.28)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(2,6,23,.75)_0%,transparent_42%)]" />

      <div className="relative mx-auto grid min-h-[620px] max-w-[1440px] items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1.2fr_.8fr]">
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
              to="/products"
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

          <div className="max-w-xl justify-self-end rounded-2xl border border-white/15 bg-slate-950/65 p-6 shadow-2xl backdrop-blur-md sm:p-8" aria-live="polite">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400">{slide.eyebrow}</p>
              <div className="flex gap-2">
                {slides.map((item, index) => (
                  <button
                    key={item.eyebrow}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show ${item.eyebrow} slide`}
                    aria-pressed={index === activeSlide}
                    className={`h-2.5 rounded-full transition-all ${index === activeSlide ? "w-8 bg-amber-400" : "w-2.5 bg-white/50 hover:bg-white"}`}
                  />
                ))}
              </div>
            </div>
            <div className="mt-7 flex min-h-40 items-center gap-5">
              {slide.art ? (
                <img src={slide.art} alt={slide.alt} className="hidden h-36 w-36 rounded-xl object-cover sm:block" />
              ) : (
                <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-400 sm:flex">
                  <SlideIcon size={58} strokeWidth={1.4} />
                </div>
              )}
              <div>
                <SlideIcon size={23} className="mb-3 text-amber-400 sm:hidden" />
                <h2 className="text-2xl font-semibold leading-tight">{slide.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">{slide.description}</p>
              </div>
            </div>
            <Link to={slide.to} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-400 transition hover:text-white">
              {slide.action} <ArrowRight size={17} />
            </Link>
            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4">
              <button type="button" onClick={() => setActiveSlide((activeSlide + slides.length - 1) % slides.length)} className="text-xs font-semibold text-slate-300 hover:text-white" aria-label="Previous homepage slide">← Previous</button>
              <p className="text-xs text-slate-400">{String(activeSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</p>
              <button type="button" onClick={() => setActiveSlide((activeSlide + 1) % slides.length)} className="text-xs font-semibold text-slate-300 hover:text-white" aria-label="Next homepage slide">Next →</button>
            </div>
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
