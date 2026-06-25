"use client";

import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function ServiceAreas() {
  const areas = ["أكتوبر", "الشيخ زايد", "التجمع", "حدائق الأهرام"];

  return (
    <section className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">مناطق الخدمة</h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400">
            نغطي مجموعة واسعة من المناطق لضمان وصول طفلك إلى مدرسته بأمان وفي الوقت المحدد.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Animated Route Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 dark:bg-slate-800 -translate-y-1/2 hidden md:block rounded-full"></div>
          
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            viewport={{ once: true }}
            className="absolute top-1/2 left-0 h-1 bg-secondary -translate-y-1/2 hidden md:block rounded-full z-0 origin-left"
          ></motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {areas.map((area, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center group"
              >
                <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full shadow-xl flex items-center justify-center border-4 border-white dark:border-slate-900 group-hover:border-secondary transition-colors relative mb-4">
                  <MapPin className="w-6 h-6 text-primary dark:text-white group-hover:text-secondary transition-colors" />
                  
                  {/* Pulse effect */}
                  <div className="absolute inset-0 rounded-full border-2 border-secondary scale-150 opacity-0 group-hover:animate-ping"></div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{area}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
