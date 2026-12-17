import { useNavigate } from "react-router-dom";

const cards = [
  {
    image: "https://br.omega.com/omegaFiles/Temperature/images/HH90_m.jpg",
    title: "THERMOMETER",
    category: "Humidity & Temperature Devices",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=85",
    title: "TRANSMITTER",
    category: "Signal Converters",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjoyM2DuxO5eL0dkGbmiP-RHXmsPIC-XUucL92sk5h5GK_8L50qD9HoYQ&s=10",
    title: "SENSOR",
    category: "Sensors",
  },
  {
    image:
      "https://powerhouseexpress.com.pk/cdn/shop/files/smart-sensor-as-807-temperature-humidity-meter_5ef4005a-0b15-4e60-94b5-742a1c1f1ebb.webp?v=1751330483&width=533",
    title: "HUMIDITY & TEMPERATURE DEVICES",
    category: "Humidity & Temperature Devices",
  },
  {
    image: "https://www.mmthailand.com/wp-content/uploads/2024/08/4-22.jpg",
    title: "TC & RT CABLES",
    category: "TC and RT Cables",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYIzOa47C14mm7mf_7K-oJXIETHfdR4ltQVHlXAayxqA&s=10",
    title: "SIGNAL CONVERTERS",
    category: "Signal Converters",
  },
];

const Grid = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-slate-100 px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-amber-600">
              Product portfolio
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Solutions for every application
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600 md:text-base">
            Explore industrial instruments and components selected for
            accuracy, durability and dependable performance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => (
          <button
            key={index}
            type="button"
            onClick={() =>
              navigate(`/products/${encodeURIComponent(card.category)}`)
            }
            className="group relative flex h-[280px] items-end overflow-hidden rounded-lg bg-cover bg-center text-left shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl"
            style={{ backgroundImage: `url(${card.image})` }}
            aria-label={`Explore ${card.title}`}
          >
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(2,6,23,.92)_0%,rgba(2,6,23,.05)_72%)] transition duration-500 group-hover:bg-[linear-gradient(0deg,rgba(2,6,23,.96)_0%,rgba(2,6,23,.18)_72%)]" />
            <div className="relative z-10 w-full p-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="text-xl font-bold text-white md:text-2xl">
                {card.title}
              </h3>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition group-hover:text-amber-400">
                View category <span aria-hidden="true">→</span>
              </span>
            </div>
          </button>
        ))}
        </div>
      </div>
    </section>
  );
};

export default Grid;