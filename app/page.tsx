import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import DoctorIntro from "@/components/home/DoctorIntro";
import Testimonials from "@/components/home/Testimonials";
import BeforeAfter from "@/components/home/BeforeAfter";
import FAQ from "@/components/home/FAQ";
import Link from "next/link";
import { Calendar, Phone, MapPin, Clock, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      
      {/* Quick Stats / Features Strip */}
      <div className="bg-slate-50 border-y border-slate-100 py-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between gap-12 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
           <span className="text-xl font-black tracking-tighter text-slate-800 flex items-center gap-2">
             <MapPin size={24} className="text-primary" /> Healthcare City Approved
           </span>
           <span className="text-xl font-black tracking-tighter text-slate-800 flex items-center gap-2">
             <Clock size={24} className="text-secondary" /> Same-Day Emergency
           </span>
           <span className="text-xl font-black tracking-tighter text-slate-800 flex items-center gap-2">
             <Phone size={24} className="text-primary" /> 24/7 Digital Booking
           </span>
           <span className="text-xl font-black tracking-tighter text-slate-800 flex items-center gap-2 hidden lg:flex">
             Invisalign Provider 2024
           </span>
        </div>
      </div>

      <ServicesPreview />
      
      {/* Modern Highlight Section */}
      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:scale-[1.02] transition-transform">
                 <div>
                    <h3 className="text-3xl font-black mb-6 text-slate-900 leading-tight">Emergency <br /> Dental Care</h3>
                    <p className="text-slate-500 mb-8 font-medium">Pain can't wait. We offer priority same-day appointments for urgent dental issues.</p>
                 </div>
                 <Link href="/contact" className="text-primary font-bold flex items-center gap-2 group text-lg">
                    Contact Emergency Line <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                 </Link>
              </div>
              <div className="lg:col-span-2 bg-primary p-12 rounded-[3rem] text-white flex flex-col md:flex-row justify-between items-center gap-12 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/20 transition-colors" />
                 <div className="relative z-10 max-w-md">
                    <h3 className="text-3xl md:text-4xl font-black mb-6 leading-tight">New Patient Special: <br /> $99 Comprehensive Exam</h3>
                    <p className="text-primary-foreground/80 mb-8 font-medium">Includes full digital X-rays, cleaning, and personalized treatment plan.</p>
                    <Link href="/booking" className="bg-white text-primary px-10 py-4 rounded-2xl font-black hover:bg-slate-50 transition-all inline-block shadow-2xl">
                       Claim Offer
                    </Link>
                 </div>
                 <div className="relative z-10 bg-white/20 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 hidden md:block">
                    <div className="text-center">
                       <p className="text-5xl font-black mb-1">$99</p>
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">One-Time Only</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      <BeforeAfter />
      <DoctorIntro />
      <Testimonials />
      <FAQ />

      {/* Final Contact CTA */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="bg-slate-900 rounded-[4rem] p-12 md:p-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 shadow-[0_50px_100px_-20px_rgba(15,23,42,0.4)]">
           <div>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">Start your journey to <br /> a <span className="text-primary">perfect smile</span> today.</h2>
              <div className="flex flex-col sm:flex-row gap-6">
                 <Link href="/booking" className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-primary/90 transition-all shadow-2xl shadow-primary/30 text-center">
                    Book Appointment
                 </Link>
                 <Link href="/contact" className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-black text-xl hover:bg-white/20 transition-all text-center backdrop-blur-md">
                    Contact Us
                 </Link>
              </div>
           </div>
           <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10">
                 <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mb-6">
                    <Phone className="text-white" size={24} />
                 </div>
                 <h4 className="text-white font-bold text-lg mb-2">Call Us</h4>
                 <p className="text-slate-400 text-sm font-medium">+1 (555) 000-1234</p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10">
                 <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center mb-6">
                    <Clock className="text-white" size={24} />
                 </div>
                 <h4 className="text-white font-bold text-lg mb-2">Open Hours</h4>
                 <p className="text-slate-400 text-sm font-medium">9am - 6pm Daily</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
