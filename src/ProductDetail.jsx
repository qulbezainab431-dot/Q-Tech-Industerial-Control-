import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import products from "./data/products";

const ProductDetail = () => {
  const { category, item } = useParams();

  const productName = decodeURIComponent(item).replaceAll("-", " ");
  const categoryName = decodeURIComponent(category).replaceAll("-", " ");

  const categoryProducts = products[categoryName] || [];
  const productData = categoryProducts.find(
    (product) => product.name.toLowerCase() === decodeURIComponent(item).replaceAll("-", " ").toLowerCase()
  );

  const image = productData?.image ||
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1000";

  const description = productData?.description ||
    "Discover our industrial product solutions, designed to support reliable performance and efficient industrial operations.";

  const features = productData?.features || [
    "Reliable industrial performance",
    "Quality-focused design",
    "Easy integration",
    "Suitable for industrial applications"
  ];

  const applications = productData?.applications || [
    "Industrial automation",
    "Manufacturing",
    "Process monitoring"
  ];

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
            alt={productName}
            className="h-[400px] w-full rounded-xl object-cover shadow-lg"
          />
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

            <div className="space-y-5">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="shrink-0 text-yellow-500" />
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-7 text-2xl font-bold">
              Applications
            </h2>

            <div className="space-y-5">
              {applications.map((application, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="shrink-0 text-yellow-500" />
                  <p className="text-gray-700">{application}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <section className="bg-gray-100 px-8 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold">
          Technical Specifications
        </h2>

        <p className="mx-auto max-w-2xl text-gray-600">
          Detailed technical specifications will be added using the official
          product catalogue.
        </p>
      </section>

    </div>
  );
};

export default ProductDetail;