"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Stethoscope, Phone, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Team", href: "/team" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="bg-slate-900 text-white text-[10px] md:text-xs py-2 px-6 flex justify-between items-center fixed top-0 left-0 right-0 z-[60]">
        <div className="flex gap-4 md:gap-6">
          <span className="flex items-center gap-1.5 opacity-80">
            <Clock size={12} className="text-secondary" />
            Mon - Sat: 9:00 AM - 6:00 PM
          </span>
          <span className="hidden sm:flex items-center gap-1.5 opacity-80">
            <Phone size={12} className="text-primary" />
            Emergency: +1 (555) 911-CARE
          </span>
        </div>
        <div className="flex gap-4">
          <Link href="/contact" className="hover:text-primary transition-colors">Location</Link>
          <Link href="/booking" className="hover:text-secondary transition-colors font-bold">New Patient Offer</Link>
        </div>
      </div>

      <nav
        className={cn(
          "fixed top-8 left-0 right-0 z-50 transition-all duration-500 px-6",
          scrolled ? "py-3" : "py-6"
        )}
      >
        <div 
          className={cn(
            "max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500",
            scrolled ? "bg-white/90 backdrop-blur-xl shadow-2xl shadow-primary/5 border border-slate-100" : "bg-transparent"
          )}
        >
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-xl text-white group-hover:rotate-[360deg] transition-all duration-700 shadow-lg shadow-primary/20">
              <Stethoscope size={24} />
            </div>
            <span className={cn(
              "text-xl font-bold tracking-tight transition-colors",
              scrolled ? "text-slate-900" : "text-slate-900" 
            )}>
              Bright<span className="text-primary">Care</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-bold transition-all hover:text-primary relative group",
                  scrolled ? "text-slate-600" : "text-slate-700"
                )}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </Link>
            ))}
            <Link
              href="/booking"
              className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 hover:scale-[1.05] active:scale-95"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-slate-900 p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-6 right-6 mt-4 bg-white/95 backdrop-blur-xl rounded-3xl border border-slate-100 shadow-2xl p-8 animate-in zoom-in-95 duration-300">
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xl font-bold text-slate-800 hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-slate-100 my-2" />
              <Link
                href="/booking"
                className="bg-primary text-white px-6 py-4 rounded-2xl text-center font-bold shadow-xl shadow-primary/20"
                onClick={() => setIsOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
