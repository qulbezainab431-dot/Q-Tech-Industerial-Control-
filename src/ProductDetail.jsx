import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import products, { categoryAliases } from "./data/products";

const ProductDetail = () => {
  const { category, item } = useParams();

  const productName = decodeURIComponent(item || "");
  const requestedCategory = decodeURIComponent(category || "");
  const categoryName = categoryAliases[requestedCategory] || requestedCategory;

  const categoryProducts = products[categoryName] || [];
  const productData = categoryProducts.find(
    (product) => product.name.toLowerCase() === productName.toLowerCase()
  );

  const image = productData?.image ||
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1000";

  const description = productData?.description ||
    "Discover our industrial product solutions, designed to support reliable performance and efficient industrial operations.";

  const features = productData?.features || [];
  const applications = productData?.applications || [];
  const specifications = productData?.specifications || [];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      <section className="bg-slate-950 px-5 py-14 text-white md:px-8 md:py-16">
        <div className="mx-auto max-w-[1440px]">
          <Link
            to={`/products/${encodeURIComponent(categoryName)}`}
            className="mb-8 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-amber-400"
          >
            <ArrowLeft size={18} />
            Back to {categoryName}
          </Link>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-amber-400">
            {categoryName}
          </p>

          <h1 className="text-3xl font-semibold capitalize md:text-5xl">
            {productName}
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 md:grid-cols-2 md:gap-12 md:px-8 md:py-16">

        <div>
          <img
            src={image}
            alt={`${productName} product illustration`}
            className="h-[400px] w-full rounded-xl object-cover shadow-lg"
          />
          <p className="mt-3 text-xs text-slate-500">Illustrations are representative unless an official model-specific photograph is provided.</p>
        </div>

        <div className="flex flex-col justify-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-yellow-600">
            Product Overview
          </p>

          <h2 className="mb-5 text-3xl font-bold capitalize">
            {productName}
          </h2>

          <p className="leading-8 text-gray-600">
            {description}
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex w-fit items-center gap-3 rounded-md bg-amber-400 px-7 py-3 font-bold text-slate-950 transition hover:bg-slate-950 hover:text-white"
          >
            Request a Quote
            <ArrowRight size={18} />
          </Link>
        </div>

      </section>

      <section className="bg-white px-8 py-16 md:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">

          <div>
            <h2 className="mb-7 text-2xl font-bold">
              Key Features
            </h2>

            {features.length ? <div className="space-y-5">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle className="shrink-0 text-yellow-500" />
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div> : <p className="text-sm leading-7 text-slate-600">Verified feature details are not yet available for this listing.</p>}
          </div>

          <div>
            <h2 className="mb-7 text-2xl font-bold">
              Applications
            </h2>

            {applications.length ? <div className="space-y-5">
              {applications.map((application) => (
                <div key={application} className="flex items-center gap-3">
                  <CheckCircle className="shrink-0 text-yellow-500" />
                  <p className="text-gray-700">{application}</p>
                </div>
              ))}
            </div> : <p className="text-sm leading-7 text-slate-600">Application suitability depends on the selected model and process conditions.</p>}
          </div>

        </div>
      </section>

      <section className="bg-gray-100 px-8 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold">
          Technical Specifications
        </h2>

        <div className="mx-auto mt-5 max-w-3xl text-left">
          {specifications.length ? (
            <ul className="space-y-3">
              {specifications.map((specification) => (
                <li key={specification} className="rounded-lg bg-white p-4 text-sm leading-6 text-slate-700">{specification}</li>
              ))}
            </ul>
          ) : <p className="text-gray-600">Product-specific technical specifications are pending an approved manufacturer datasheet.</p>}
          {productData?.source && (
            <a href={productData.source} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-semibold text-sky-800 underline">
              Open official manufacturer product page
            </a>
          )}
        </div>
      </section>

    </div>
  );
};

export default ProductDetail;