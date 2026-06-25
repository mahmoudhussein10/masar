"use client";

import { motion } from "framer-motion";
import { UserCheck, Eye, Route, CreditCard, School, Headset } from "lucide-react";

export default function WhyMasar() {
  const features = [
    { icon: UserCheck, title: "اختيار السائقين بعناية", description: "نحرص على تعيين أفضل السائقين الموثوقين مع فحص دوري وشامل." },
    { icon: Eye, title: "متابعة الرحلات لحظة بلحظة", description: "يمكنك تتبع رحلة طفلك مباشرة من خلال تطبيقنا المخصص." },
    { icon: Route, title: "تنظيم خطوط السير", description: "خطوط سير ذكية ومنظمة لضمان وصول الطلاب في أسرع وقت." },
    { icon: CreditCard, title: "اشتراكات مرنة", description: "باقات دفع تناسب الجميع، ذهاب وعودة أو إحداهما فقط." },
    { icon: School, title: "خدمة مخصصة للمدارس", description: "نقل آمن لطلاب المدارس الحكومية والخاصة والدولية." },
    { icon: Headset, title: "دعم سريع ومباشر", description: "فريق دعم فني متواجد دائماً للرد على استفساراتكم وحل أي مشكلة." },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">لماذا يثق أولياء الأمور في مسار؟</h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all group"
            >
              <div className="w-14 h-14 bg-primary/5 dark:bg-primary/20 rounded-2xl flex items-center justify-center text-primary dark:text-secondary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">{feature.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
