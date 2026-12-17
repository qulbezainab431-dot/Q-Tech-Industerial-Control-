import { useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const contactDetails = [
    {
      icon: Phone,
      title: "Call Us",
      detail: "+92 3009414380",
      href: "tel:+923009414380",
    },
    {
      icon: Mail,
      title: "Email Us",
      detail: "qtecic@gmail.com",
      href: "mailto:qtecic@gmail.com?subject=Q-Tech%20Website%20Inquiry",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      detail: "Address: Office No. 10 & 9, 1st floor, New Electric Market, Ansa Tower, near Bull Road, Gawalmandi, Lahore, 54000",
    },
    {
      icon: Clock,
      title: "Working Hours",
      detail: "Mon-Sat(9am-5pm)",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSending(true);
    setStatus("");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is missing.");
      setStatus("error");
      setSending(false);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          to_email: "qtecic@gmail.com",
        },
        {
          publicKey,
        }
      );

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");

    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      <section className="relative flex min-h-[420px] items-center overflow-hidden bg-black px-8 py-20 text-white md:px-20">

        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600')] bg-cover bg-center opacity-20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">

          <p className="mb-5 font-bold uppercase tracking-[4px] text-yellow-400">
            Get In Touch
          </p>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
            Let's Discuss Your Industrial Requirements
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-gray-300">
            Have a question about our products or services?
            Contact Q-Tech Industrial Control. We would be happy
            to hear from you.
          </p>

        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-8 py-20 md:grid-cols-2 md:px-16">

        <div>

          <p className="mb-3 font-bold uppercase tracking-widest text-yellow-600">
            Contact Information
          </p>

          <h2 className="mb-6 text-3xl font-extrabold">
            We Are Here To Help
          </h2>

          <p className="mb-10 leading-8 text-gray-600">
            Get in touch with our team for product inquiries,
            technical information and industrial solutions.
          </p>

          <div className="space-y-7">

            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-start gap-5"
                >

                  <div className="rounded-lg bg-black p-4 text-yellow-400">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      {item.title}
                    </h3>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-2 inline-block text-sm text-gray-600 underline decoration-gray-300 underline-offset-4 transition hover:text-amber-700"
                      >
                        {item.detail}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm text-gray-600">
                        {item.detail}
                      </p>
                    )}
                  </div>

                </div>
              );
            })}

          </div>

        </div>

        <div className="rounded-2xl bg-white p-8 shadow-xl md:p-10">

          <h2 className="mb-2 text-2xl font-extrabold">
            Send Us An Inquiry
          </h2>

          <p className="mb-8 text-sm text-gray-500">
            Fill out the form and tell us how we can help.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-yellow-500"
                />
              </div>

            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is your inquiry about?"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-yellow-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Your Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={5}
                required
                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-yellow-500"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="flex w-full items-center justify-center gap-3 rounded-lg bg-black px-6 py-4 font-bold text-white transition hover:bg-yellow-500 hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? "Sending Inquiry..." : "Send Inquiry"}

              <Send size={18} />
            </button>

            {status === "success" && (
              <div className="flex items-center gap-3 rounded-lg bg-green-50 p-4 text-green-700">
                <CheckCircle size={22} />

                <p className="text-sm font-semibold">
                  Thank you! Your inquiry has been sent successfully.
                </p>
              </div>
            )}

            {status === "error" && (
              <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                <p className="font-semibold">
                  The automated form could not send this inquiry.
                </p>
                <a
                  href={`mailto:qtecic@gmail.com?subject=${encodeURIComponent(formData.subject || "Website inquiry")}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\n${formData.message}`)}`}
                  className="mt-2 inline-block font-bold underline"
                >
                  Send the same inquiry by email
                </a>
              </div>
            )}

          </form>

        </div>

      </section>


      <section className="bg-yellow-500 px-8 py-16 text-center">

        <MessageSquare
          size={42}
          className="mx-auto mb-5 text-black"
        />

        <h2 className="text-3xl font-extrabold">
          Need Help Choosing a Product?
        </h2>

        <p className="mt-4 text-gray-900">
          Explore our industrial product range.
        </p>

        <Link
          to="/products/Humidity%20%26%20Temperature%20Devices"
          className="mt-8 inline-flex items-center gap-3 rounded-md bg-black px-8 py-4 font-bold text-white transition hover:bg-white hover:text-black"
        >
          Explore Products
          <ArrowRight size={18} />
        </Link>

      </section>
<section className="bg-white px-8 py-16 md:px-16">
  <div className="mx-auto max-w-7xl">

    <div className="mb-10 text-center">
      <MapPin size={42} className="mx-auto mb-5 text-yellow-500" />

      <h2 className="text-3xl font-extrabold">
        Visit Q-Tech Industrial Control
      </h2>

      <p className="mt-4 text-gray-600">
        Ansa Tower, New Electric Market, near Bull Road, Lahore, Pakistan.
      </p>
    </div>

    <div className="overflow-hidden rounded-2xl shadow-xl">
      <iframe
        title="Q-Tech Industrial Control Location"
        src="https://maps.google.com/maps?q=Q-Tech%20Industrial%20Control%2C%20Ansa%20Tower%2C%20Lahore&t=&z=16&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>

    <div className="mt-6 text-center">
      <a
        href="https://share.google/iwGW2uRJbkgMPgHl1"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-black px-7 py-3 font-bold text-white transition hover:bg-yellow-500 hover:text-black"
      >
        Get Directions
        <MapPin size={18} />
      </a>
    </div>

  </div>
</section>
    </div>
  );
};

export default Contact;