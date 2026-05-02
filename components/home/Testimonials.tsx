"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Patient",
    content: "The best dental experience I've ever had. The staff is so friendly and professional. I actually look forward to my check-ups now!",
    stars: 5,
  },
  {
    name: "Michael Chen",
    role: "Patient",
    content: "I got my braces here and the results are amazing. Dr. Smith was very patient and explained everything clearly. Highly recommended!",
    stars: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Patient",
    content: "Clean, modern facility with state-of-the-art equipment. The teeth whitening procedure was quick and painless. My smile has never looked better.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 p-20 opacity-5">
        <Quote size={200} className="text-primary" />
      </div>
      
      <div className="text-center mb-16 relative z-10">
        <h2 className="heading-2 mb-4">What Our Patients Say</h2>
        <p className="text-body max-w-2xl mx-auto">
          We're proud to have helped thousands of patients achieve their perfect smile. Here's what some of them have to say.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex flex-col h-full"
          >
            <div className="flex gap-1 mb-6">
              {[...Array(testimonial.stars)].map((_, i) => (
                <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-slate-700 italic mb-8 flex-grow leading-relaxed">
              "{testimonial.content}"
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                <p className="text-xs text-slate-500">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
