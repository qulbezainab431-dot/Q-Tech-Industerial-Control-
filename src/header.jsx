
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import ProductsMenu from "./productsMenu";

const Header = () => {
  const [showProducts, setShowProducts] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Calibration Services", path: "/calibration" },
    { name: "Automation Innovation", path: "/automation" },
    { name: "Contact Us", path: "/contact" },
    { name: "About Us", path: "/about" },
  ];

  const navClass = (path) =>
    `whitespace-nowrap text-sm font-semibold transition-colors duration-200 hover:text-amber-400 ${
      location.pathname === path
        ? "text-amber-400"
        : "text-slate-200"
    }`;

  return (
    <header className="relative z-50 border-b border-white/10 bg-slate-950 text-white">
      <div className="mx-auto flex h-[112px] max-w-[1440px] items-center justify-between gap-6 px-5 md:px-8">

        <Link to="/" className="flex shrink-0 items-center gap-3">
          <img
            src="/q tech logo.jpeg"
            alt="Q-Tech Industrial Control Logo"
            className="h-[88px] w-[88px] rounded-full border border-white/10 object-cover"
          />

          <div>
            <h1 className="text-3xl font-bold leading-tight md:text-4xl">
              Q-Tech
            </h1>
            <p className="hidden text-sm font-semibold uppercase tracking-[0.22em] text-slate-400 sm:block">
              Industrial Control
            </p>
          </div>
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">

            <li
              className="relative"
              onMouseEnter={() => setShowProducts(true)}
              onMouseLeave={() => setShowProducts(false)}
            >
              <button
                type="button"
                onClick={() => setShowProducts((prev) => !prev)}
                className={`flex items-center gap-1 text-sm font-semibold transition-colors duration-200 hover:text-amber-400 ${
                  location.pathname.startsWith("/products")
                    ? "text-amber-400"
                    : "text-slate-200"
                }`}
              >
                Products
                <ChevronDown size={15} />
              </button>

              {showProducts && (
                <ProductsMenu />
              )}
            </li>

            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  onClick={() => setShowProducts(false)}
                  className={navClass(item.path)}
                >
                  {item.name}
                </Link>
              </li>
            ))}

          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white lg:hidden"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <section
        aria-labelledby="food-grade-heading"
        className="border-t border-white/10 bg-slate-900 px-5 py-5 md:px-8 md:py-6"
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-5 sm:grid-cols-[150px_1fr]">
          <img
            src="/assets/industrial/food-grade-lubricant.svg"
            alt="Unbranded illustration of a lubricant container"
            className="hidden h-28 w-full rounded-xl object-cover sm:block"
          />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-400">
              Industrial maintenance
            </p>
            <h2 id="food-grade-heading" className="mt-1 text-xl font-semibold text-white md:text-2xl">
              Food Grade Lubricants
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-300">
              Select for equipment compatibility, operating conditions and applicable site requirements.
            </p>
            <Link
              to="/food-grade-lubricants"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-amber-400 transition hover:text-white"
            >
              Explore the range <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {mobileOpen && (
        <nav className="absolute inset-x-0 top-[112px] border-t border-white/10 bg-slate-950 px-5 py-5 shadow-2xl lg:hidden">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-200"
          >
            Home
          </Link>
          <Link
            to="/products/Pressure%20Transmitters"
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-200"
          >
            Products
          </Link>
          <Link to="/made-in-pakistan" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-amber-300">Made in Pakistan</Link>
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-lg px-3 py-3 text-sm font-semibold ${navClass(item.path)}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
