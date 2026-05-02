"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, Sparkles, UserRoundCheck, Microscope, HeartPulse, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "General Check-up",
    description: "Regular dental exams are critical for maintaining good oral health. We perform a thorough check of your teeth, gums, and mouth.",
    icon: <UserRoundCheck size={32} />,
    color: "bg-blue-500/10 text-blue-600",
    features: ["Oral Exam", "X-Rays", "Cancer Screening"]
  },
  {
    title: "Teeth Cleaning",
    description: "Professional cleaning (prophylaxis) removes plaque and tartar that regular brushing can't reach, preventing gum disease.",
    icon: <ShieldCheck size={32} />,
    color: "bg-emerald-500/10 text-emerald-600",
    features: ["Plaque Removal", "Polishing", "Fluoride Treatment"]
  },
  {
    title: "Teeth Whitening",
    description: "Our professional whitening treatments can brighten your teeth by several shades in just one visit, safely and effectively.",
    icon: <Sparkles size={32} />,
    color: "bg-amber-500/10 text-amber-600",
    features: ["Fast Results", "Safe for Enamel", "Long-lasting"]
  },
  {
    title: "Orthodontics",
    description: "We offer traditional braces and clear aligners to correct misaligned teeth and bite issues for children and adults.",
    icon: <Activity size={32} />,
    color: "bg-purple-500/10 text-purple-600",
    features: ["Invisalign", "Metal Braces", "Retainers"]
  },
  {
    title: "Dental Fillings",
    description: "We use tooth-colored composite materials to restore teeth damaged by decay, ensuring a natural and durable result.",
    icon: <Zap size={32} />,
    color: "bg-cyan-500/10 text-cyan-600",
    features: ["Natural Look", "Durable", "Mercury-free"]
  },
  {
    title: "Root Canal Treatment",
    description: "When the pulp of a tooth becomes infected, a root canal can save the tooth and eliminate pain. It's more comfortable than you think!",
    icon: <Microscope size={32} />,
    color: "bg-rose-500/10 text-rose-600",
    features: ["Pain Relief", "Tooth Preservation", "Quiet Tech"]
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="section-padding">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="heading-1 mb-6"
          >
            Our Dental <span className="text-primary">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-body max-w-2xl mx-auto"
          >
            We provide a comprehensive range of dental treatments using the latest technology to ensure your comfort and the best possible results.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-[2.5rem] bg-white border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 flex flex-col"
            >
              <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                {service.description}
              </p>
              
              <ul className="space-y-2 mb-8">
                {service.features.map(feature => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-slate-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link 
                href="/booking"
                className="w-full bg-primary/10 text-primary py-3 rounded-xl font-bold text-center group-hover:bg-primary group-hover:text-white transition-all"
              >
                Book This Service
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FAQ Preview or CTA */}
      <div className="mt-20 section-padding">
        <div className="bg-slate-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Don't see what you're looking for?</h2>
          <p className="text-slate-300 mb-10 max-w-xl mx-auto relative z-10">
            Contact us today to discuss your specific needs. We offer many specialized treatments not listed here.
          </p>
          <Link 
            href="/contact"
            className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-all relative z-10 inline-block"
          >
            Contact Our Office
          </Link>
        </div>
      </div>
    </div>
  );
}
