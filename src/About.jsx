
import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  ShieldCheck,
  Settings,
  Thermometer,
  Radio,
  Database,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const About = () => {
  const strengths = [
    "Industrial measurement solutions",
    "Temperature and humidity monitoring",
    "Reliable control and automation products",
    "Technical support and customer assistance",
  ];

  const expertise = [
    {
      icon: Thermometer,
      title: "Temperature Solutions",
      description:
        "Temperature measurement and monitoring solutions for industrial environments.",
    },
    {
      icon: Radio,
      title: "Signal Conversion",
      description:
        "Signal conversion and communication solutions for industrial equipment.",
    },
    {
      icon: Settings,
      title: "Industrial Automation",
      description:
        "Control devices and automation solutions for industrial processes.",
    },
    {
      icon: Database,
      title: "Data Monitoring",
      description:
        "Data logging and monitoring solutions for measurement applications.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">

      <section className="relative flex min-h-[420px] items-center bg-black px-8 py-20 text-white md:px-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1600')] bg-cover bg-center opacity-30" />

        <div className="relative z-10 max-w-3xl">
          <p className="mb-5 font-bold uppercase tracking-[4px] text-yellow-400">
            About Q-Tech Industrial Control
          </p>

          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Engineering Solutions for a Smarter Industrial Future
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Discover industrial measurement, control and automation
            solutions designed to support modern industrial applications.
          </p>

          <Link
            to="/products/Humidity%20%26%20Temperature%20Devices"
            className="mt-8 inline-flex items-center gap-3 rounded-md bg-yellow-500 px-7 py-3 font-bold text-black transition hover:bg-white"
          >
            Explore Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-8 py-20 md:grid-cols-2 md:px-16">

        <div>
          <p className="mb-3 font-bold uppercase tracking-widest text-yellow-600">
            Who We Are
          </p>

          <h2 className="mb-6 text-3xl font-extrabold md:text-4xl">
            About Q-Tech Industrial Control
          </h2>

          <p className="mb-5 leading-8 text-gray-600">
            Q-Tech Industrial Control focuses on industrial measurement,
            monitoring, control and automation solutions. Our product
            range covers temperature and humidity devices, sensors,
            signal converters, data loggers, cables and measurement
            instruments.
          </p>

          <p className="leading-8 text-gray-600">
            We aim to help industrial customers explore suitable
            technologies and solutions for their measurement and
            process control requirements.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1000"
            alt="Industrial equipment"
            className="h-[380px] w-full object-cover"
          />
        </div>

      </section>

      <section className="bg-gray-100 px-8 py-20 md:px-16">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

          <div className="rounded-xl border-t-4 border-yellow-500 bg-white p-10 shadow-sm">
            <Target size={42} className="mb-6 text-yellow-500" />

            <h2 className="mb-5 text-2xl font-bold">
              Our Mission
            </h2>

            <p className="leading-8 text-gray-600">
              To provide accessible industrial measurement and control
              solutions that support reliable operations, efficient
              processes and informed technical decisions.
            </p>
          </div>

          <div className="rounded-xl border-t-4 border-yellow-500 bg-white p-10 shadow-sm">
            <Eye size={42} className="mb-6 text-yellow-500" />

            <h2 className="mb-5 text-2xl font-bold">
              Our Vision
            </h2>

            <p className="leading-8 text-gray-600">
              To become a trusted name in industrial control and
              measurement solutions through continuous improvement,
              technology and customer-focused service.
            </p>
          </div>

        </div>
      </section>

      <section className="mx-auto max-w-7xl px-8 py-20 md:px-16">

        <div className="mb-12 text-center">
          <p className="mb-3 font-bold uppercase tracking-widest text-yellow-600">
            What We Offer
          </p>

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Our Areas of Expertise
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Explore our industrial product and technology categories.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-yellow-400 hover:shadow-xl"
              >
                <Icon size={38} className="mb-6 text-yellow-500" />

                <h3 className="mb-4 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </section>

      <section className="bg-black px-8 py-20 text-white md:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-3 font-bold uppercase tracking-widest text-yellow-400">
              Why Choose Us
            </p>

            <h2 className="text-3xl font-extrabold md:text-4xl">
              Industrial Solutions That Matter
            </h2>

            <p className="mt-5 leading-8 text-gray-400">
              We focus on industrial product categories and solutions
              that support measurement, monitoring and process control.
            </p>
          </div>

          <div className="space-y-6">
            {strengths.map((strength) => (
              <div key={strength} className="flex items-center gap-4">
                <CheckCircle className="shrink-0 text-yellow-400" size={22} />
                <p className="font-medium text-gray-200">
                  {strength}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-yellow-500 px-8 py-16 text-center">
        <ShieldCheck size={45} className="mx-auto mb-5 text-black" />

        <h2 className="text-3xl font-extrabold">
          Looking for Industrial Solutions?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-900">
          Explore our product range and connect with Q-Tech Industrial
          Control for your industrial requirements.
        </p>

        <Link
          to="/products/Humidity%20%26%20Temperature%20Devices"
          className="mt-8 inline-flex items-center gap-3 rounded-md bg-black px-8 py-4 font-bold text-white transition hover:bg-white hover:text-black"
        >
          Explore Our Products
          <ArrowRight size={18} />
        </Link>
      </section>

    </div>
  );
};

export default About;
