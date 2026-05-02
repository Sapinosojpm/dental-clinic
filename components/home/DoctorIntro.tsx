"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, GraduationCap } from "lucide-react";
import Link from "next/link";

const stats = [
  { icon: <Award className="text-primary" />, label: "Years Experience", value: "15+" },
  { icon: <Users className="text-secondary" />, label: "Happy Patients", value: "10k+" },
  { icon: <GraduationCap className="text-primary" />, label: "Expert Doctors", value: "08+" },
];

export default function DoctorIntro() {
  return (
    <section className="section-padding bg-slate-50 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl z-10">
            <Image
              src="/team-img.png"
              alt="Our Dental Team"
              width={600}
              height={500}
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl -z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-2 mb-6">
            Meet the Experts Behind <br />
            <span className="text-primary">Your New Smile</span>
          </h2>
          <p className="text-body mb-8">
            Our team consists of highly qualified professionals dedicated to providing the best dental care. We use the latest techniques and technology to ensure your comfort and satisfaction.
          </p>

          <div className="space-y-4 mb-10">
            {[
              "Highly experienced and friendly staff",
              "Advanced dental technology and equipment",
              "Personalized treatment plans for every patient",
              "Comfortable and relaxing clinic environment"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 size={20} className="text-secondary" />
                <span className="text-slate-700 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="mb-2">{stat.icon}</div>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link 
              href="/team"
              className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:scale-[1.02] active:scale-95 inline-block"
            >
              Meet Our Team
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
