"use client";

import { motion } from "framer-motion";
import { FileText, Map as MapIcon, CheckCircle, Bus } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    { icon: FileText, title: "إرسال بيانات الطالب", desc: "قم بتعبئة نموذج التسجيل ببيانات طفلك والمدرسة." },
    { icon: MapIcon, title: "تحديد خط السير", desc: "نقوم بدراسة الموقع وتحديد خط السير الأنسب والأسرع." },
    { icon: CheckCircle, title: "تأكيد الاشتراك", desc: "إتمام عملية الدفع وتأكيد المواعيد مع السائق." },
    { icon: Bus, title: "بداية الرحلات", desc: "ينطلق طفلك في رحلته اليومية بأمان وراحة." },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">كيف تعمل مسار؟</h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting dashed line */}
          <div className="absolute top-12 left-0 w-full h-0.5 border-t-2 border-dashed border-slate-300 dark:border-slate-700 hidden md:block"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-secondary text-primary font-bold rounded-full flex items-center justify-center z-20 border-2 border-white dark:border-slate-950">
                  {idx + 1}
                </div>

                {/* Icon Container */}
                <div className="w-24 h-24 bg-white dark:bg-slate-900 rounded-3xl shadow-xl flex items-center justify-center border border-slate-100 dark:border-slate-800 text-primary dark:text-white mb-6 relative z-10 group hover:-translate-y-2 transition-transform">
                  <step.icon className="w-10 h-10 group-hover:text-secondary transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
