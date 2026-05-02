"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Do you accept dental insurance?",
    answer: "Yes, we accept most major dental insurance plans. Our team will handle all the paperwork and help you maximize your benefits."
  },
  {
    question: "How often should I visit the dentist?",
    answer: "We recommend a professional check-up and cleaning every six months to maintain optimal oral health and catch potential issues early."
  },
  {
    question: "Are your whitening treatments safe for sensitive teeth?",
    answer: "Absolutely. We use professional-grade whitening systems that are specifically formulated to minimize sensitivity while delivering maximum results."
  },
  {
    question: "What should I do in a dental emergency?",
    answer: "Call our emergency line immediately. We prioritize dental emergencies and aim to see patients on the same day whenever possible."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-4">
            <HelpCircle size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Questions</span>
          </div>
          <h2 className="heading-2 mb-4">Common Questions</h2>
          <p className="text-slate-500">Everything you need to know about our services and clinic.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i}
              className={`rounded-2xl border transition-all ${
                openIndex === i ? "border-primary bg-slate-50 shadow-lg shadow-primary/5" : "border-slate-100 hover:border-primary/30"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className={`font-bold text-lg ${openIndex === i ? "text-primary" : "text-slate-900"}`}>
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`transition-transform duration-300 ${openIndex === i ? "rotate-180 text-primary" : "text-slate-400"}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
