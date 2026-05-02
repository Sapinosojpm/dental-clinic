"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Calendar, Activity, ShieldCheck, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-white">
      {/* Dynamic Background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[10%] right-[5%] w-[40rem] h-[40rem] bg-primary/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[5%] left-[2%] w-[30rem] h-[30rem] bg-secondary/5 rounded-full blur-[100px]" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#0ea5e9 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>

      <div className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-100 px-5 py-2.5 rounded-full mb-8 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-secondary animate-ping" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Now Accepting New Patients</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.1] text-slate-900 tracking-tight">
            Your <span className="text-primary italic">Smile</span>, <br />
            Our Professional <br />
            <span className="relative">
              Mission
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-secondary/30" viewBox="0 0 200 12" fill="none">
                 <path d="M2 10C50 2 150 2 198 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          
          <p className="text-xl text-slate-500 mb-12 max-w-lg leading-relaxed font-medium">
            Discover world-class dental care where advanced technology meets a personalized, gentle touch. We don't just treat teeth; we care for people.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <Link
              href="/booking"
              className="bg-primary text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary/90 transition-all shadow-2xl shadow-primary/30 hover:scale-[1.05] active:scale-95 text-lg"
            >
              <Calendar size={22} />
              Book Appointment
            </Link>
            <Link
              href="/services"
              className="bg-white text-slate-800 border-2 border-slate-100 px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all hover:border-primary/20 hover:scale-[1.05] active:scale-95 text-lg"
            >
              View Services
              <ChevronRight size={22} className="text-primary" />
            </Link>
          </div>
          
          <div className="mt-16 flex items-center gap-10">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 flex items-center justify-center overflow-hidden shadow-lg shadow-slate-200/50">
                   <div className="w-full h-full bg-gradient-to-br from-primary/30 to-secondary/30" />
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4, 5].map(i => <Sparkles key={i} size={12} className="text-amber-400 fill-amber-400" />)}
              </div>
              <p className="text-sm font-bold text-slate-900 leading-none">
                4.9/5 <span className="text-slate-400 font-medium ml-1">from 2k+ patients</span>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative px-4 lg:px-0"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(14,165,233,0.15)] border-[12px] border-white group">
            <Image
              src="/hero-img.png"
              alt="BrightCare Dental Clinic"
              width={700}
              height={800}
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
          </div>
          
          {/* Floating Trust Badges */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-2xl z-20 flex flex-col items-center gap-2 border border-slate-100 hidden sm:flex"
          >
            <div className="bg-secondary text-white p-3 rounded-2xl shadow-lg shadow-secondary/30">
              <ShieldCheck size={32} />
            </div>
            <p className="text-xs font-black text-slate-900 uppercase tracking-tighter">Certified Care</p>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 bg-white/90 backdrop-blur-xl p-6 rounded-[2.5rem] shadow-2xl z-20 border border-slate-100 hidden sm:block"
          >
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-4 rounded-2xl text-primary">
                <Activity size={32} />
              </div>
              <div>
                <p className="text-3xl font-black text-slate-900 tracking-tight">99.8%</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>

          {/* Background circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary/5 rounded-full -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-secondary/5 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
