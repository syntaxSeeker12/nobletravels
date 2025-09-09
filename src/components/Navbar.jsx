import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // Removed Plane since logo will replace it
import { Button } from "../components/ui/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "destinations", label: "Destination Packages" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-white/40 shadow-sm font-poppins">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        
        {/* Logo + Text */}
        <a href="#home" className="flex items-center gap-3">
          {/* 👉 Logo image (put your logo.png in /public folder) */}
 <img
  src="/logo.png"
  alt="Noble Travel Solutions"
  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full object-cover shadow-lg"
/>



          <div className="leading-tight">
            <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-rose-800">
              Noble Travel Solutions
            </p>
            <p className="text-xs md:text-sm text-slate-600 font-medium tracking-wide">
              Flights • Tours • Hotels • Holiday Packages
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="text-sm md:text-base font-semibold hover:text-rose-600 transition-all tracking-wide"
            >
              {n.label}
            </a>
          ))}
          <a href="#booking" className="ml-2">
            <Button className="rounded-2xl shadow-lg bg-rose-600 hover:bg-rose-700 text-sm md:text-base font-semibold">
              Book Now
            </Button>
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t shadow-md font-poppins">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {navItems.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="text-base font-semibold hover:text-rose-600 transition-all tracking-wide"
                onClick={() => setOpen(false)}
              >
                {n.label}
              </a>
            ))}
            <a href="#booking">
              <Button className="w-full rounded-2xl bg-rose-600 hover:bg-rose-700 font-semibold text-base">
                Book Now
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
