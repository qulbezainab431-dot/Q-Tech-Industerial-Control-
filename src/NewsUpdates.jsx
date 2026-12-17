

const newsArticles = [
  {
    id: 1,
    category: "Company News",
    date: "October 20, 2026",
    title: "Introducing Our Latest Company Developments",
    description:
      "Discover the latest developments, improvements, and milestones from our team as we continue to grow.",
    image:
      "/q tech logo.jpeg",
    link: "/contact",
  },
  {
    id: 2,
    category: "Project Update",
    date: "October 15, 2026",
    title: "A Look at Our Recent Projects",
    description:
      "Explore our recent work, the challenges we solved, and the solutions we delivered to our clients.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
    link: "/contact",
  },
  {
    id: 3,
    category: "Articles",
    date: "October 10, 2026",
    title: "What's Next for Our Industry?",
    description:
      "Read our thoughts on emerging trends, new opportunities, and the future of our industry.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    link: "/contact",
  },
];

const NewsUpdates = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-8 md:py-24">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600 mb-4">
              Stay Informed
            </p>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
              News & Updates<span className="text-gray-400">.</span>
            </h2>

            <p className="text-gray-600 text-base md:text-lg mt-5 max-w-2xl">
              Explore our latest company news, project updates, insights,
              and articles.
            </p>
          </div>

          <a
            href="/news"
            className="inline-flex items-center gap-3 font-medium hover:gap-5 transition-all duration-300"
          >
            View all news <span className="text-xl">→</span>
          </a>
        </div>

        {/* News Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col h-full"
            >
              {/* Image */}
              <a href={article.link} className="block overflow-hidden rounded-xl">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-64 md:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </a>

              {/* Content */}
              <div className="flex flex-col flex-1 pt-6">
                <div className="flex flex-wrap items-center gap-3 text-sm mb-4">
                  <span className="font-semibold">
                    {article.category}
                  </span>

                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />

                  <time className="text-gray-500">
                    {article.date}
                  </time>
                </div>

                <h3 className="text-2xl font-semibold leading-snug mb-4">
                  <a
                    href={article.link}
                    className="hover:text-gray-500 transition-colors"
                  >
                    {article.title}
                  </a>
                </h3>

                <p className="text-gray-600 leading-7 mb-6">
                  {article.description}
                </p>

                <a
                  href={article.link}
                  className="mt-auto inline-flex items-center gap-2 font-medium hover:gap-4 transition-all duration-300"
                >
                  Read article <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default NewsUpdates;
