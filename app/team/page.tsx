"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Briefcase, Mail, Award, GraduationCap, Microscope } from "lucide-react";

const doctors = [
  {
    name: "Dr. Jonathan Smith",
    specialization: "Principal Dentist",
    experience: "15+ Years",
    bio: "Dr. Smith graduated from Harvard Dental School and has dedicated his career to cosmetic dentistry and oral rehabilitation.",
    color: "bg-blue-500"
  },
  {
    name: "Dr. Elena Rodriguez",
    specialization: "Orthodontist",
    experience: "10+ Years",
    bio: "Specializing in Invisalign and modern braces, Dr. Elena is passionate about creating perfectly aligned smiles for all ages.",
    color: "bg-emerald-500"
  },
  {
    name: "Dr. Marcus Thorne",
    specialization: "Endodontist",
    experience: "12+ Years",
    bio: "Expert in root canal therapy and microscopic dentistry, Dr. Thorne focuses on painless procedures and tooth preservation.",
    color: "bg-amber-500"
  },
  {
    name: "Dr. Sarah Williams",
    specialization: "Pediatric Dentist",
    experience: "8+ Years",
    bio: "With a gentle approach and friendly personality, Dr. Sarah makes dental visits a fun experience for children.",
    color: "bg-rose-500"
  }
];

export default function TeamPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="section-padding">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="heading-1 mb-6"
          >
            Our Expert <span className="text-primary">Team</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-body max-w-2xl mx-auto"
          >
            Our doctors are leaders in their fields, committed to providing compassionate care and staying at the forefront of dental innovation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
            >
              <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden">
                <div className={`absolute inset-0 ${doctor.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                  <User size={100} strokeWidth={1} />
                </div>
                {/* Image placeholder - in a real app, use real photos */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex gap-4">
                    <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors">
                      <MessageCircle size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors">
                      <Briefcase size={18} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <p className="text-primary font-bold text-sm mb-1 uppercase tracking-wider">{doctor.specialization}</p>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{doctor.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {doctor.bio}
                </p>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
                  <Award size={14} className="text-secondary" />
                  <span>{doctor.experience} Experience</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Philosophy Section */}
      <div className="bg-slate-50 py-24 px-6 mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center text-primary mx-auto mb-8">
            <Microscope size={32} />
          </div>
          <h2 className="heading-2 mb-8">Our Treatment Philosophy</h2>
          <p className="text-xl text-slate-600 leading-relaxed italic">
            "We believe that everyone deserves a healthy, beautiful smile. Our approach combines clinical excellence with personal care, ensuring that every patient feels heard, respected, and comfortable during their journey to oral health."
          </p>
        </div>
      </div>
    </div>
  );
}

import { User } from "lucide-react";
