"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useAdmin } from "@/context/AdminContext";

export default function Hero() {
  const { settings } = useAdmin();
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] bg-primary overflow-hidden flex items-center pt-36 pb-24 md:pb-32">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20">
        <svg viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-cover">
          <path d="M0 400C240 400 480 600 720 600C960 600 1200 400 1440 400" stroke="#E4A72C" strokeWidth="2" strokeDasharray="10 10" />
          <path d="M0 600C240 600 480 800 720 800C960 800 1200 600 1440 600" stroke="#E4A72C" strokeWidth="4" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Right Side - Text (RTL) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white space-y-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight whitespace-pre-wrap">
              {settings.heroTitle.split('\n').map((line, i) => (
                <span key={i} className={i === 1 ? "text-secondary block mt-2" : ""}>{line}</span>
              ))}
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 max-w-lg leading-relaxed">
              {settings.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollTo('booking')}
                className="bg-secondary text-primary px-8 py-4 rounded-2xl font-bold text-lg hover:bg-yellow-400 transition-all shadow-lg shadow-secondary/30 flex items-center justify-center gap-2 group"
              >
                احجز لطفلك الآن
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scrollTo('pricing')}
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center"
              >
                تعرف على الباقات
              </button>
            </div>

            <div className="pt-8 flex flex-wrap gap-6 border-t border-white/10">
              {settings.trustPoints.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="text-slate-200">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Left Side - Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center"
          >
            {/* Elegant overlay/glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 to-transparent rounded-[3rem] transform rotate-3 blur-2xl z-0"></div>
            
            {/* Hero Image */}
            <div className="relative h-[90%] w-[90%] z-10 drop-shadow-2xl flex items-center justify-center">
               <Image 
                 src="/hero.png" 
                 alt="MASAR School Transportation" 
                 fill 
                 sizes="(max-width: 1024px) 90vw, 45vw"
                 className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
                 priority 
               />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
