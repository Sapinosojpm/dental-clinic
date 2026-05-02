"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ArrowLeft } from "lucide-react";

const results = [
  {
    title: "Smile Makeover",
    description: "Complete transformation using porcelain veneers and whitening.",
    tags: ["Cosmetic", "Whitening"]
  },
  {
    title: "Orthodontic Care",
    description: "Invisalign treatment to correct alignment and bite issues.",
    tags: ["Invisalign", "Aligners"]
  }
];

export default function BeforeAfter() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-padding bg-slate-900 text-white rounded-[4rem] mx-6 my-24 relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full mb-6">
            <Sparkles size={16} className="text-primary" />
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Real Results</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Transformations that <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Change Lives</span>
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-md">
            Our patients' results speak for themselves. We take pride in delivering life-changing smiles with precision and care.
          </p>

          <div className="space-y-6">
            {results.map((result, i) => (
              <motion.div 
                key={i}
                onClick={() => setActive(i)}
                className={`p-6 rounded-3xl border transition-all cursor-pointer ${
                  active === i ? "bg-white/10 border-primary shadow-xl" : "bg-transparent border-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-xl">{result.title}</h4>
                  <div className="flex gap-2">
                    {result.tags.map(tag => (
                      <span key={tag} className="text-[10px] bg-primary/20 text-primary px-2 py-1 rounded-md font-bold uppercase tracking-tighter">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{result.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 flex gap-4">
             <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                <ArrowLeft size={20} />
             </button>
             <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                <ArrowRight size={20} />
             </button>
          </div>
        </div>

        <div className="relative group">
          <div className="aspect-[4/5] bg-slate-800 rounded-[3rem] overflow-hidden border-8 border-white/5 relative shadow-2xl">
             {/* Comparison Slider UI Mockup */}
             <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                <p className="text-slate-500 font-bold italic">Before & After Slider View</p>
             </div>
             
             <div className="absolute bottom-8 left-8 right-8 p-6 glass rounded-2xl border border-white/10 backdrop-blur-md">
                <p className="text-xs text-primary font-black uppercase mb-1">Patient #1242</p>
                <p className="text-sm font-bold text-slate-800">"I can't stop smiling. The process was so easy and the results are better than I imagined."</p>
             </div>
             
             {/* Slider handle mockup */}
             <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-white z-20">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center cursor-ew-resize">
                   <div className="flex gap-1">
                      <div className="w-1 h-3 bg-primary rounded-full" />
                      <div className="w-1 h-3 bg-primary rounded-full" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
