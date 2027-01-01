import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import products, { categoryAliases } from "./data/products";

const CategoryPage = () => {
  const { category } = useParams();

  const requestedCategory = decodeURIComponent(category || "").replaceAll("-", " ");
  const categoryName = categoryAliases[requestedCategory] || requestedCategory;
  const categoryProducts = products[categoryName] || [];
  const categoryDescriptions = {
    "Signal Converters": "Signal conditioning products. The brief leaves open whether the replaced thermometer category should be labelled Signal Converter or Temperature Transmitter; that classification is pending Q-Tech confirmation.",
    "Pressure Transmitters": "Pressure measurement products and model-specific information. Confirm each range, connection and wetted material against its approved datasheet.",
    "Portable Flow Meters": "Portable measurement instruments for field checks. Product compatibility and performance depend on meter technology and process conditions.",
    "Thermocouples & PT100": "Temperature sensors, including thermocouple assemblies and platinum resistance sensors.",
    "Digital Temperature Sensors": "Brand listings requested for Maxwell and Odel; spelling and model availability remain to be confirmed.",
    "TM Transmitters": "Temperature transmitter brands requested: Honeywell, Rosemount and Endress+Hauser. No supply or distributor relationship is implied.",
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <section className="bg-slate-950 px-5 py-14 text-white md:px-8 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-amber-400">
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-amber-400">
            Q-Tech product range
          </p>

          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
            {categoryName}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
            {categoryDescriptions[categoryName] || "Explore industrial instruments for measurement, control and automation applications."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-16">

        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold text-slate-950 md:text-3xl">
            Available Products
          </h2>
          {categoryProducts.length > 0 && (
            <p className="text-sm text-slate-500">
              {categoryProducts.length} products
            </p>
          )}
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {categoryProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${encodeURIComponent(categoryName)}/${encodeURIComponent(product.name)}`}
                className="group overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="h-64 overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={`${product.name} illustration`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <h3 className="text-xl font-bold">{product.name}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{product.description}</p>
                  </div>
                  <ArrowUpRight className="text-yellow-500" />
                </div>
              </Link>
            ))}

          </div>
        ) : (
          <p className="rounded-xl border border-slate-200 bg-white p-6 text-gray-600">Product listings are being verified. Please contact Q-Tech for confirmed models and availability.</p>
        )}

      </section>
    </div>
  );
};

export default CategoryPage;