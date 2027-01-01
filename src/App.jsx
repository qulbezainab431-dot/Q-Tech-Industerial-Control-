import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import Header from "./header";
import Body1 from "./Body1";
import Grid from "./Grid";
import Footer from "./Footer";
import About from "./About";
import Contact from "./Contact";
import CategoryPage from "./CategoryPage";
import ProductDetail from "./ProductDetail";
import MadeInPakistan from "./MadeInPakistan";
import FoodGradeLubricants from "./FoodGradeLubricants";

const ServicePage = ({ title }) => (
  <>
    <main className="bg-slate-100 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-amber-600">
          Q-Tech Services
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
          Professional support for industrial measurement and process
          applications. Contact our team to discuss your technical
          requirements and service schedule.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex rounded-md bg-slate-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-amber-400 hover:text-slate-950"
        >
          Request a Consultation
        </Link>
      </div>
    </main>
    <Footer />
  </>
);

const LegalPage = ({ title }) => (
  <>
    <main className="min-h-[520px] bg-slate-100 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-amber-600">
          Q-Tech Industrial Control
        </p>
        <h1 className="text-4xl font-semibold text-slate-950 md:text-5xl">{title}</h1>
        <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
          <p>
            Q-Tech Industrial Control uses website information only to respond
            to product inquiries and improve customer support.
          </p>
          <p>
            For questions about website information or the handling of an
            inquiry, please contact us through the official contact page.
          </p>
        </div>
        <Link
          to="/contact"
          className="mt-8 inline-flex rounded-md bg-slate-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-amber-400 hover:text-slate-950"
        >
          Contact Q-Tech
        </Link>
      </div>
    </main>
    <Footer />
  </>
);

const Home = () => {
  return (
    <>
      <Body1 />
      <Grid />
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<><About /><Footer /></>} />
        <Route path="/contact" element={<><Contact /><Footer /></>} />
        <Route path="/made-in-pakistan" element={<><MadeInPakistan /><Footer /></>} />
        <Route path="/food-grade-lubricants" element={<><FoodGradeLubricants /><Footer /></>} />
        <Route path="/calibration" element={<ServicePage title="Calibration Services" />} />
        <Route path="/inspection" element={<Navigate to="/food-grade-lubricants" replace />} />
        <Route path="/automation" element={<ServicePage title="Automation Innovation" />} />
        <Route path="/privacy" element={<LegalPage title="Privacy Policy" />} />
        <Route path="/terms" element={<LegalPage title="Terms of Use" />} />
        <Route path="/products/:category" element={<CategoryPage />} />
        <Route path="/products/:category/:item" element={<ProductDetail />} />
        <Route path="/products" element={<Navigate to="/products/Pressure%20Transmitters" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;