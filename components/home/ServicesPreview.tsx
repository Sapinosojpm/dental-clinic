"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, Sparkles, ShieldCheck, Microscope, HeartPulse, UserRoundCheck } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "General Check-up",
    description: "Comprehensive oral examinations to maintain your dental health.",
    icon: <UserRoundCheck size={32} />,
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "Teeth Whitening",
    description: "Brighten your smile with our professional whitening treatments.",
    icon: <Sparkles size={32} />,
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    title: "Orthodontics",
    description: "Straighten your teeth with modern braces and clear aligners.",
    icon: <Activity size={32} />,
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    title: "Root Canal",
    description: "Painless root canal treatments to save your natural teeth.",
    icon: <Microscope size={32} />,
    color: "bg-rose-500/10 text-rose-600",
  },
];

export default function ServicesPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-2 mb-4"
        >
          Our Featured Services
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-body max-w-2xl mx-auto"
        >
          We offer a wide range of dental services designed to meet all your oral health needs in one comfortable location.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
          >
            <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {service.description}
            </p>
            <Link 
              href="/services" 
              className="text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all"
            >
              Learn More
              <span>&rarr;</span>
            </Link>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <Link 
          href="/services"
          className="inline-flex items-center gap-2 text-slate-600 font-semibold hover:text-primary transition-colors"
        >
          View All Services <span className="text-xl">→</span>
        </Link>
      </div>
    </section>
  );
}
