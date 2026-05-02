"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Heart, Activity, Microscope, Clock } from "lucide-react";
import Image from "next/image";

const values = [
  {
    title: "Patient Comfort",
    description: "We prioritize your comfort with a gentle touch and a relaxing environment designed to reduce dental anxiety.",
    icon: <Heart size={24} className="text-rose-500" />,
  },
  {
    title: "Clinical Excellence",
    description: "Our doctors continuously update their skills to provide the highest standard of dental care using proven techniques.",
    icon: <ShieldCheck size={24} className="text-primary" />,
  },
  {
    title: "Modern Technology",
    description: "We invest in the latest dental technology to make procedures faster, more accurate, and more comfortable.",
    icon: <Microscope size={24} className="text-secondary" />,
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="heading-1 mb-8">
              Changing Lives, One <span className="text-primary">Smile</span> at a Time
            </h1>
            <p className="text-body mb-6">
              Founded in 2010, BrightCare Dental has grown from a small family practice to a leading dental clinic known for excellence and innovation. Our mission is simple: to provide accessible, high-quality dental care that transforms lives.
            </p>
            <p className="text-body mb-10">
              We understand that visiting the dentist can be stressful for many. That's why we've designed our clinic and our processes with your peace of mind as our top priority. From the moment you walk in, you'll experience a difference in how you're treated.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-bold text-slate-900 mb-2">12+</p>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Years of Care</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-slate-900 mb-2">25k+</p>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Procedures Done</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <Image 
                src="/hero-img.png" 
                alt="Our Clinic" 
                width={600} 
                height={500} 
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
              <div className="bg-secondary/10 p-3 rounded-2xl text-secondary">
                <ShieldCheck size={32} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Certified Clinic</p>
                <p className="text-xs text-slate-500">Global Standards</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Our Core Values</h2>
          <p className="text-body max-w-2xl mx-auto">These principles guide everything we do, from basic check-ups to complex surgeries.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all"
            >
              <div className="mb-6">{value.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Equipment highlights */}
      <div className="mt-32 section-padding bg-slate-900 text-white rounded-[4rem] mx-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">State-of-the-Art <br /> Dental Technology</h2>
            <div className="space-y-6">
              {[
                { title: "Digital 3D X-Rays", desc: "Lower radiation and more precise imaging for better diagnosis." },
                { title: "Intraoral Cameras", desc: "See exactly what the dentist sees on a screen in real-time." },
                { title: "Soft Tissue Lasers", desc: "For faster healing and less invasive gum treatments." },
                { title: "Quiet Handpieces", desc: "Reduced noise and vibration for a more peaceful experience." },
              ].map((tech) => (
                <div key={tech.title} className="flex gap-4">
                  <div className="mt-1">
                    <Activity size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{tech.title}</h4>
                    <p className="text-slate-400 text-sm">{tech.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="aspect-square rounded-3xl bg-white/5 backdrop-blur-md" />
             <div className="aspect-square rounded-3xl bg-primary/20 backdrop-blur-md translate-y-8" />
             <div className="aspect-square rounded-3xl bg-secondary/20 backdrop-blur-md -translate-y-8" />
             <div className="aspect-square rounded-3xl bg-white/5 backdrop-blur-md" />
          </div>
        </div>
      </div>
    </div>
  );
}
