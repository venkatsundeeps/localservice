"use client";
import { useState } from "react";

const items = [
  {
    title: "Leak Repair",
    desc: "Quick detection and repair of leaks to prevent damage.",
    price: 499,
  },
  {
    title: "Drain Cleaning",
    desc: "Fast clearing of clogged drains and sewer lines.",
    price: 399,
  },
  {
    title: "Installations",
    desc: "Professional installation of fixtures and appliances.",
    price: 799,
  },
  {
    title: "Water Heater Service",
    desc: "Maintenance and repair of water heaters for optimal performance.",
    price: 999,
  },
  {
    title: "Pipe Replacement",
    desc: "Upgrade old or damaged pipes to ensure safe water flow.",
    price: 1499,
  },
  {
    title: "Emergency Plumbing",
    desc: "24/7 emergency response for urgent plumbing issues.",
    price: 599,
  },
];

export default function Services() {
  const [selected, setSelected] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showOffering, setShowOffering] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleServiceClick(title: string) {
    setSelected(title === selected ? null : title);
    setShowForm(false);
    setShowOffering(true);
    setSubmitted(false);
  }

  function handleBookNow() {
    setShowOffering(false);
    setShowForm(true);
    setSubmitted(false);
  }

  function handleFormChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setShowForm(false);
    setShowOffering(false);
    setForm({ name: "", email: "", phone: "", message: "" });
  }

  const selectedItem = items.find((item) => item.title === selected);

  return (
    <section id="services" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 text-center">
          Our Services
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item.title}
              className={`p-6 border rounded-lg text-center transition-shadow cursor-pointer ${
                selected === item.title
                  ? "ring-2 ring-blue-500 shadow-lg"
                  : "hover:shadow"
              }`}
              onClick={() => handleServiceClick(item.title)}
            >
              <div className="h-12 w-12 mx-auto bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold">
                I
              </div>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.desc}</p>
              {/* Book Now button is now shown in the offering modal */}
              {/* The form is now rendered as a modal below */}
              {selected === item.title && submitted && (
                <div className="mt-4 text-green-600 font-semibold">
                  Thank you! We will reach out now.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Offering Modal Popup */}
      {showOffering && selectedItem && !showForm && !submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md relative animate-fade-in">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl font-bold"
              onClick={() => {
                setShowOffering(false);
                setSelected(null);
              }}
              aria-label="Close"
            >
              ×
            </button>
            <h3 className="text-2xl font-bold mb-2 text-center">
              {selectedItem.title}
            </h3>
            <p className="mb-4 text-gray-700 text-center">
              {selectedItem.desc}
            </p>
            <div className="mb-6 text-center">
              <span className="text-3xl font-extrabold text-blue-700">
                ₹{selectedItem.price}
              </span>
              <span className="ml-2 text-gray-500 text-base">per service</span>
            </div>
            <button
              className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              onClick={() => handleBookNow()}
            >
              Continue to Book
            </button>
          </div>
        </div>
      )}

      {/* Modal Popup for Booking Form */}
      {showForm && selected && !submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md relative animate-fade-in">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl font-bold"
              onClick={() => setShowForm(false)}
              aria-label="Close"
            >
              ×
            </button>
            <h3 className="text-xl font-semibold mb-4 text-center">
              Book {selected}
            </h3>
            <form className="space-y-3 text-left" onSubmit={handleSubmit}>
              <input
                className="block w-full border rounded px-3 py-2"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleFormChange}
                required
              />
              <input
                className="block w-full border rounded px-3 py-2"
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleFormChange}
                required
              />
              <input
                className="block w-full border rounded px-3 py-2"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleFormChange}
                required
              />
              <textarea
                className="block w-full border rounded px-3 py-2"
                name="message"
                placeholder="Message"
                value={form.message}
                onChange={handleFormChange}
                rows={3}
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
