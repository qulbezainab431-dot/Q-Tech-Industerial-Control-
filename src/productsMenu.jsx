import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Settings,
  Radio,
  Database,
  Thermometer,
  Scan,
  Cable,
  Wrench,
  FlaskConical,
  ArrowUpRight,
} from "lucide-react";

const ProductsMenu = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = [
    {
      name: "Control Devices",
      icon: Settings,
      description: "Industrial devices for reliable process control.",
      items: [
        "Digital Controllers",
        "Process Controllers",
        "Temperature Controllers",
        "PID Controllers",
      ],
    },
    {
      name: "Signal Converters",
      icon: Radio,
      description: "Signal conversion solutions for industrial systems.",
      items: [
        "Signal Isolators",
        "Signal Transmitters",
        "Signal Conditioners",
        "Frequency Converters",
      ],
    },
    {
      name: "Data Loggers",
      icon: Database,
      description: "Solutions for recording and monitoring industrial data.",
      items: [
        "Temperature Data Loggers",
        "Humidity Data Loggers",
        "Multi-Channel Data Loggers",
        "Digital Data Recorders",
      ],
    },
    {
      name: "Humidity & Temperature Devices",
      icon: Thermometer,
      description: "Devices for measuring and monitoring temperature and humidity.",
      items: [
        "Digital Thermometers",
        "Infrared Thermometers",
        "Industrial Temperature Sensors",
        "Digital Temperature Controllers",
        "Temperature Data Loggers",
        "Humidity Meters",
      ],
    },
    {
      name: "Sensors",
      icon: Scan,
      description: "Industrial sensors for accurate measurement and detection.",
      items: [
        "Temperature Sensors",
        "Proximity Sensors",
        "Pressure Sensors",
        "Humidity Sensors",
      ],
    },
    {
      name: "TC and RT Cables",
      icon: Cable,
      description: "Cables for industrial temperature measurement applications.",
      items: [
        "Thermocouple Cables",
        "RTD Cables",
        "Extension Cables",
        "Compensating Cables",
      ],
    },
    {
      name: "Utility Software",
      icon: Wrench,
      description: "Software solutions for industrial monitoring and control.",
      items: [
        "Monitoring Software",
        "Configuration Software",
        "Data Management Software",
        "Control Software",
      ],
    },
    {
      name: "SEMM Instruments",
      icon: FlaskConical,
      description: "Industrial measurement and monitoring instruments.",
      items: [
        "Measurement Instruments",
        "Monitoring Instruments",
        "Testing Instruments",
        "Industrial Instruments",
      ],
    },
  ];

  const selectedCategory = categories[activeCategory];

  const handleCategoryClick = (categoryName) => {
    navigate(`/products/${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="absolute left-0 top-full z-50 w-[850px] overflow-hidden rounded-xl border border-gray-200 bg-white text-black shadow-2xl">

      <div className="grid grid-cols-5">

        <div className="col-span-2 bg-gray-100 p-5">

          <h2 className="mb-5 border-b border-gray-300 pb-3 text-lg font-bold">
            Product Categories
          </h2>

          <div className="space-y-2">
            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => {
                    setActiveCategory(index);
                    handleCategoryClick(category.name);
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold transition duration-200 ${
                    activeCategory === index
                      ? "bg-black text-yellow-400"
                      : "text-gray-700 hover:bg-black hover:text-yellow-400"
                  }`}
                >
                  <Icon size={19} />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

        </div>

        <div className="col-span-3 p-7">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-yellow-600">
                Explore Products
              </p>

              <h2 className="text-2xl font-bold">
                {selectedCategory.name}
              </h2>
            </div>

            <selectedCategory.icon size={35} className="text-yellow-500" />
          </div>

          <p className="mb-7 text-sm leading-6 text-gray-500">
            {selectedCategory.description}
          </p>

          <div className="grid grid-cols-2 gap-3">
            {selectedCategory.items.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-lg border border-gray-200 p-3 text-sm font-medium text-gray-700"
              >
                <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                {item}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleCategoryClick(selectedCategory.name)}
            className="mt-8 flex items-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-yellow-500 hover:text-black"
          >
            Explore All Products
            <ArrowUpRight size={18} />
          </button>

        </div>

      </div>

      <div className="flex items-center justify-between bg-black px-6 py-4 text-white">
        <p className="text-sm">
          Q-Tech Industrial Control
        </p>

        <p className="text-xs text-gray-400">
          Industrial Solutions & Technology
        </p>
      </div>

    </div>
  );
};

export default ProductsMenu;