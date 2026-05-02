import React from "react";
import Link from "next/link";
import { Stethoscope, Mail, Phone, MapPin, MessageCircle, Camera, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="bg-primary p-2 rounded-xl text-white">
              <Stethoscope size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Bright<span className="text-primary">Care</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed mb-6">
            Providing world-class dental care with a gentle touch. Your smile is our priority and our passion.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors">
              <MessageCircle size={20} />
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              <Camera size={20} />
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              <Send size={20} />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/team" className="hover:text-primary transition-colors">Our Doctors</Link></li>
            <li><Link href="/booking" className="hover:text-primary transition-colors">Book Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Services</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/services" className="hover:text-primary transition-colors">General Check-up</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Teeth Whitening</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Braces / Orthodontics</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Root Canal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-primary" />
              <span>+1 (555) 000-1234</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-primary" />
              <span>hello@brightcare.com</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-primary mt-1" />
              <span>123 Dental Lane, Suite 100<br />Healthcare City, HC 12345</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-800 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} BrightCare Dental Clinic. All rights reserved.</p>
      </div>
    </footer>
  );
}
