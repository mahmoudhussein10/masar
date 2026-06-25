"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    { name: "أم محمد", role: "ولية أمر", text: "خدمة ممتازة ومريحة جداً. أصبحت مطمئنة على أطفالي كل يوم، والسائقون في قمة الاحترام.", rating: 5 },
    { name: "أبو خالد", role: "ولي أمر", text: "التزام كامل بالمواعيد وتطبيق التتبع فكرة رائعة جداً، سهلت علينا الكثير.", rating: 5 },
    { name: "أم سارة", role: "ولية أمر", text: "أفضل خدمة باصات تعاملت معها، الاهتمام بالتفاصيل وراحة الطلاب شيء يذكر فيشكر.", rating: 5 },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">ماذا يقول أولياء الأمور؟</h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 relative"
            >
              <Quote className="absolute top-8 left-8 w-10 h-10 text-slate-100 dark:text-slate-800" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed relative z-10">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                <div className="w-12 h-12 bg-primary/10 dark:bg-primary/30 rounded-full flex items-center justify-center text-primary dark:text-secondary font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">{review.name}</h4>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
