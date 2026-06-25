"use client";

import { motion } from "framer-motion";
import { Navigation, Bell, ShieldCheck, Smartphone, CheckCircle } from "lucide-react";

export default function MobileApp() {
  const features = [
    { icon: Navigation, title: "تتبع الرحلة", desc: "شاهد تحرك الحافلة على الخريطة في الوقت الفعلي." },
    { icon: Bell, title: "إشعارات فورية", desc: "تنبيهات عند اقتراب الحافلة وعند الصعود والنزول." },
    { icon: ShieldCheck, title: "تأكيد الصعود والوصول", desc: "سجل دقيق لحضور الطالب لمزيد من الأمان." },
    { icon: Smartphone, title: "سهولة التواصل", desc: "تواصل مباشر مع السائق والدعم الفني بضغطة زر." },
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-primary/40 rounded-full blur-3xl -translate-y-1/4 -translate-x-1/4"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Right Side - Text (RTL) */}
          <div className="space-y-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">كل ما تحتاجه في متناول يدك</h2>
              <p className="text-xl text-slate-400">
                تطبيق مسار صُمم خصيصاً ليمنح أولياء الأمور راحة البال الكاملة من خلال متابعة دقيقة لرحلة أبنائهم.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <div className="w-12 h-12 bg-white/10 border border-white/10 rounded-xl flex items-center justify-center text-secondary">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-slate-200 transition-colors">
                App Store
              </button>
              <button className="bg-white/10 border border-white/20 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/20 transition-colors">
                Google Play
              </button>
            </div>
          </div>

          {/* Left Side - Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            {/* Phone Mockup Frame */}
            <div className="relative w-[300px] h-[600px] bg-slate-800 rounded-[3rem] border-8 border-slate-700 shadow-2xl shadow-black/50 overflow-hidden flex flex-col">
              {/* Notch */}
              <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
                <div className="w-1/3 h-full bg-slate-700 rounded-b-2xl"></div>
              </div>
              
              {/* App Screen Content (Mockup) */}
              <div className="flex-1 bg-slate-50 relative flex flex-col p-6 pt-12">
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                  <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
                </div>
                
                <div className="w-full h-48 bg-slate-200 rounded-2xl mb-6 relative overflow-hidden">
                  {/* Fake map */}
                  <div className="absolute inset-0 bg-slate-300 opacity-50"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-secondary rounded-full border-2 border-white"></div>
                </div>
                
                <div className="space-y-4">
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                  <div className="h-16 bg-slate-200 rounded-xl mt-8"></div>
                </div>
              </div>
            </div>

            {/* Floating Element */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -left-8 top-32 bg-white text-slate-800 p-4 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">تم الوصول</p>
                <p className="font-bold text-sm">المدرسة الدولية</p>
              </div>
            </motion.div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
