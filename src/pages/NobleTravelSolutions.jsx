import React, { useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Textarea } from "../components/ui/Textarea";
import { Label } from "../components/ui/Label";
import PackagesSection from "../components/PackagesSection";
import ServiceCard from "../components/ServiceCard";
import Navbar from "../components/Navbar";

export default function NobleTravelSolutions() {
  // ---------------- STATE ----------------
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    destination: "",
    start: "",
    end: "",
    travellers: 1,
    notes: "",
  });

  const [status, setStatus] = useState(""); // ✅ success / error message

  // ---------------- HANDLERS ----------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.service ||
      !form.destination ||
      !form.start ||
      !form.end
    ) {
      setStatus("⚠️ Please complete all required fields.");
      return;
    }

    try {
      const response = await fetch("https://formspree.io/f/xkgvyopq", {
        method: "POST",
        body: JSON.stringify(form),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setStatus("✅ Thanks! We will connect with you soon.");
        setForm({
          name: "",
          email: "",
          phone: "",
          service: "",
          destination: "",
          start: "",
          end: "",
          travellers: 1,
          notes: "",
        });
      } else {
        setStatus("❌ Oops! Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus("❌ Network error. Please try later.");
    }
  };

  // ---------------- UI ----------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-sky-100 to-rose-100 text-slate-800">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-[60vh] flex flex-col items-center justify-center text-center p-10"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Explore the World with Us ✈️
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          Book Flights, Hotels, Tours & Holiday Packages at the best prices
          with <b>Noble Travel Solutions</b>.
        </p>
      </section>

      {/* SERVICES */}
      <section id="about" className="py-16 px-6 bg-white/70">
        <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <ServiceCard
            title="Flights"
            description="Book domestic & international flights easily."
          />
          <ServiceCard
            title="Hotels"
            description="Stay at top-rated hotels at great prices."
          />
          <ServiceCard
            title="Tours"
            description="Choose guided tours for amazing experiences."
          />
        </div>
      </section>

      {/* DESTINATION PACKAGES */}
      <PackagesSection />

      {/* BOOKING FORM */}
      <section
        id="booking"
        className="py-16 px-6 bg-gradient-to-br from-white/80 to-sky-50"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">
            Book Your Trip
          </h2>

          {/* Grid container */}
          <div className="bg-white shadow-2xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-slate-100 items-stretch">
            {/* LEFT: image */}
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Travel"
                className="w-full h-full object-cover min-h-[520px]"
              />
            </div>

            {/* RIGHT: booking form */}
            <div className="p-8 md:p-12">
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="service">Service</Label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 text-gray-800 px-4 py-2"
                    required
                  >
                    <option value="">Select Service</option>
                    <option value="flights">Flights</option>
                    <option value="hotels">Hotels</option>
                    <option value="tours">Tours</option>
                    <option value="packages">Holiday Packages</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="destination">Destination</Label>
                  <Input
                    id="destination"
                    name="destination"
                    value={form.destination}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="start">Start Date</Label>
                  <Input
                    id="start"
                    type="date"
                    name="start"
                    value={form.start}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="end">End Date</Label>
                  <Input
                    id="end"
                    type="date"
                    name="end"
                    value={form.end}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="travellers">Travellers</Label>
                  <Input
                    id="travellers"
                    type="number"
                    name="travellers"
                    min="1"
                    value={form.travellers}
                    onChange={handleChange}
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                  />
                </div>

                <div className="md:col-span-2 text-center">
                  <Button
                    type="submit"
                    className="px-8 py-3 rounded-xl shadow-md bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold hover:scale-105 transition-transform"
                  >
                    Submit Booking
                  </Button>
                </div>
              </form>

              {/* ✅ Status message */}
              {status && (
                <p className="mt-4 text-center text-sm font-medium text-green-600">
                  {status}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="py-6 bg-slate-800 text-slate-200 text-center"
      >
        <p>📞 +91 98765 43210 | 📧 info@nobletravels.com</p>
        <p className="mt-2 text-sm">
          © {new Date().getFullYear()} Noble Travel Solutions. All Rights
          Reserved.
        </p>
      </footer>
    </div>
  );
}
