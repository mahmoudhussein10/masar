"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
  const features = ["التزام بالمواعيد", "خدمة عملاء", "تنظيم الرحلات"];

  const handleSelectPackage = (pkg: string) => {
    // Broadcast event to booking form
    window.dispatchEvent(new CustomEvent('selectPackage', { detail: pkg }));
    // Scroll to booking form
    const el = document.getElementById("booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-24 bg-primary relative overflow-hidden">
      {/* Background styling */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 text-white">
          <h2 className="text-4xl font-bold mb-4">باقات الاشتراك</h2>
          <p className="text-slate-300 text-lg">يتم تحديد السعر النهائي حسب المنطقة الجغرافية ومسافة الرحلة.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          
          {/* Package 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-[2rem]"
          >
            <h3 className="text-2xl font-bold text-white mb-2">باقة الذهاب فقط</h3>
            <p className="text-slate-400 mb-8">رحلة واحدة يومياً من المنزل إلى المدرسة.</p>
            
            <ul className="space-y-4 mb-8">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-300">
                  <div className="bg-secondary/20 p-1 rounded-full text-secondary">
                    <Check className="w-4 h-4" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            
            <button 
              onClick={() => handleSelectPackage("الذهاب فقط")}
              className="w-full py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/10 transition-colors"
            >
              اختر هذه الباقة
            </button>
          </motion.div>

          {/* Package 3 - Highlighted */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-b from-secondary to-yellow-600 p-1 rounded-[2rem] shadow-2xl shadow-secondary/20 relative transform md:-translate-y-4"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-primary font-bold px-4 py-1 rounded-full text-sm">
              الأكثر طلباً
            </div>
            <div className="bg-white dark:bg-slate-900 h-full w-full rounded-[1.9rem] p-8">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">الذهاب والعودة</h3>
              <p className="text-slate-500 mb-8">الرحلة الكاملة يومياً لضمان راحة طفلك.</p>
              
              <ul className="space-y-4 mb-8">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <div className="bg-secondary/20 p-1 rounded-full text-secondary">
                      <Check className="w-4 h-4" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => handleSelectPackage("الذهاب والعودة")}
                className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-primary/30"
              >
                اختر هذه الباقة
              </button>
            </div>
          </motion.div>

          {/* Package 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-[2rem]"
          >
            <h3 className="text-2xl font-bold text-white mb-2">باقة العودة فقط</h3>
            <p className="text-slate-400 mb-8">رحلة واحدة يومياً من المدرسة إلى المنزل.</p>
            
            <ul className="space-y-4 mb-8">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-300">
                  <div className="bg-secondary/20 p-1 rounded-full text-secondary">
                    <Check className="w-4 h-4" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            
            <button 
              onClick={() => handleSelectPackage("العودة فقط")}
              className="w-full py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/10 transition-colors"
            >
              اختر هذه الباقة
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
