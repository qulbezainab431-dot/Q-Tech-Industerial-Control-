
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

const LinkList = ({ title, items }) => (
  <div>
    <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">{title}</h2>
    <div className="flex flex-col gap-3">
      {items.map((item) =>
        typeof item === "object" ? (
          <Link
            key={item.label}
            to={item.to}
            className="text-sm text-slate-300 transition-colors hover:text-white"
          >
            {item.label}
          </Link>
        ) : (
          <span key={item} className="text-sm text-slate-300">{item}</span>
        )
      )}
    </div>
  </div>
);

const Footer = () => {
  const [subscribeMessage, setSubscribeMessage] = useState("");

  const company = [
    { label: "About Us", to: "/about" },
    { label: "Contact Us", to: "/contact" },
    { label: "Made in Pakistan", to: "/made-in-pakistan" },
    { label: "Food Grade Lubricants", to: "/food-grade-lubricants" },
    { label: "Calibration Services", to: "/calibration" },
    { label: "Inspection Services", to: "/inspection" },
    { label: "Automation Innovation", to: "/automation" },
  ];

  const services = [
    { label: "Calibration", to: "/calibration" },
    { label: "Inspection", to: "/inspection" },
    { label: "Pressure Transmitters", to: "/products/Pressure%20Transmitters" },
    { label: "Thermocouples & PT100", to: "/products/Thermocouples%20%26%20PT100" },
    { label: "Automation", to: "/automation" },
    { label: "Technical Support", to: "/contact" },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    const subject = "Request to receive Q-Tech product updates";
    const body = `Please add this email address to product update communications: ${email}`;
    window.location.href = `mailto:qtecic@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubscribeMessage("Your email app should open with a request. Send it to complete your subscription request.");
  };

  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/q tech logo.jpeg"
                alt="Q-Tech Industrial Control"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-bold">Q-Tech</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Industrial Control</p>
              </div>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-7 text-slate-400">
              Industrial measurement, control and automation solutions built
              around precision and dependable support.
            </p>
          </div>

          <LinkList title="Company" items={company} />
          <LinkList title="Capabilities" items={services} />

          <div>
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Contact</h2>
            <div className="space-y-4 text-sm text-slate-300">
              <a href="tel:+923009414380" className="flex items-center gap-3 hover:text-white">
                <Phone size={16} className="text-amber-400" />
                +92 300 9414380
              </a>
              <a href="mailto:qtecic@gmail.com" className="flex items-center gap-3 hover:text-white">
                <Mail size={16} className="text-amber-400" />
                qtecic@gmail.com
              </a>
              <p className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-amber-400" />
                New Electric Market, Gawalmandi, Lahore
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="mt-7">
              <label htmlFor="footer-email" className="mb-2 block text-xs font-semibold text-slate-400">
                Request product updates
              </label>
              <div className="flex border-b border-slate-700 pb-2">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  placeholder="Email address"
                  required
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
                />
                <button type="submit" aria-label="Email a product updates request" className="text-amber-400">
                  <ArrowRight size={18} />
                </button>
              </div>
              {subscribeMessage && (
                <p role="status" className="mt-3 text-xs leading-5 text-slate-400">
                  {subscribeMessage}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Q-Tech Industrial Control. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
