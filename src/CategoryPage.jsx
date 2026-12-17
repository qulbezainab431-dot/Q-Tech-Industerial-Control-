import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import products from "./data/products";

const CategoryPage = () => {
  const { category } = useParams();

  const categoryName = decodeURIComponent(category).replaceAll("-", " ");

  const categoryProducts = products[categoryName] || [];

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
            Explore professional industrial equipment selected for accuracy,
            reliability and dependable operation.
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
                <div className="h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex items-center justify-between p-6">
                  <h3 className="text-xl font-bold capitalize">
                    {product.name}
                  </h3>

                  <ArrowUpRight className="text-yellow-500" />
                </div>
              </Link>
            ))}

          </div>
        ) : (
          <p className="text-gray-600">
            Products will be added soon.
          </p>
        )}

      </section>
    </div>
  );
};

export default CategoryPage;