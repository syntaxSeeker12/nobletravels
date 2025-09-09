// BookingCard.js
import React, { useState } from "react";
import { Input } from "./Input";
import { Textarea } from "./Textarea";

export default function BookingCard() {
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

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.service ||
      !form.destination ||
      !form.start ||
      !form.end
    ) {
      alert("Please complete all required fields.");
      return;
    }
    alert("✅ Thanks! Your booking request has been received.");
  };

  return (
    <div className="max-w-4xl mx-auto my-12 bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-slate-100 font-poppins">
      {/* Image Section */}
      <div className="hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          alt="Mountains"
          className="w-full h-full object-cover"
        />
      </div>
      {/* Form Section */}
      <div className="p-8 md:p-12">
        <h2 className="text-2xl font-bold mb-8 text-center">Book Your Trip</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label="Full Name" name="name" value={form.name} onChange={handleChange} required />
          <Input label="Email" type="email" name="email" value={form.email} onChange={handleChange} required />
          <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} required />
          <Input label="Service" name="service" value={form.service} onChange={handleChange} required />
          <Input label="Destination" name="destination" value={form.destination} onChange={handleChange} required />
          <Input label="Start Date" type="date" name="start" value={form.start} onChange={handleChange} required />
          <Input label="End Date" type="date" name="end" value={form.end} onChange={handleChange} required />
          <Input label="Travellers" type="number" name="travellers" min="1" value={form.travellers} onChange={handleChange} />
          <div className="md:col-span-2">
            <Textarea label="Additional Notes" name="notes" value={form.notes} onChange={handleChange} />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold mt-2 shadow-lg hover:scale-105 transition-transform"
            >
              Submit Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
