"use client";

import { motion } from "framer-motion";
import { Send, User, Phone, School, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { useAdmin } from "@/context/AdminContext";

const formatPhoneNumber = (phone: string) => {
  if (!phone) return "";
  if (phone.startsWith("20") && phone.length === 12) {
    return `+20 ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8)}`;
  }
  return phone;
};

export default function BookingForm() {
  const { bookings, setBookings, packages, areas, settings } = useAdmin();
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    parentName: "",
    phone: "",
    studentName: "",
    school: "",
    area: "",
    package: "الذهاب والعودة",
  });

  useEffect(() => {
    // Listen for package selections from the Pricing section
    const handlePackageSelection = (e: any) => {
      if (e.detail) {
        setFormData(prev => ({ ...prev, package: e.detail }));
      }
    };
    window.addEventListener('selectPackage', handlePackageSelection);
    return () => window.removeEventListener('selectPackage', handlePackageSelection);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking = {
      id: Date.now().toString(),
      parentName: formData.parentName,
      phone: formData.phone,
      studentName: formData.studentName,
      school: formData.school,
      area: formData.area,
      package: formData.package,
      date: new Date().toLocaleDateString('ar-EG'),
      status: "جديد" as const
    };
    setBookings([newBooking, ...bookings]);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 5000);
    setFormData({ parentName: "", phone: "", studentName: "", school: "", area: "", package: "الذهاب والعودة" });
  };

  return (
    <section id="booking" className="py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950 rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800">
          
          {/* Left Side - Info */}
          <div className="md:w-5/12 bg-primary p-12 text-white flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <h2 className="text-4xl font-bold mb-6 relative z-10">احجز مقعد طفلك الآن</h2>
            <p className="text-slate-300 text-lg mb-8 relative z-10">
              قم بتعبئة النموذج وسنتواصل معك في أسرع وقت لتأكيد الاشتراك وتحديد خط السير المناسب.
            </p>
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">اتصل بنا</p>
                  <a href={`tel:${settings.phone}`} className="font-bold text-lg dir-ltr hover:text-secondary transition-colors block">
                    {formatPhoneNumber(settings.phone)}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="md:w-7/12 p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                
                {/* Parent Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">اسم ولي الأمر</label>
                  <div className="relative">
                    <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="text" 
                      required
                      value={formData.parentName}
                      onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-12 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                      placeholder="الاسم الثلاثي"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">رقم الهاتف</label>
                  <div className="relative">
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-12 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                      placeholder="01xxxxxxxxx"
                    />
                  </div>
                </div>

                {/* Student Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">اسم الطالب</label>
                  <div className="relative">
                    <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="text" 
                      required
                      value={formData.studentName}
                      onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-12 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                      placeholder="اسم الطالب"
                    />
                  </div>
                </div>

                {/* School */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">اسم المدرسة</label>
                  <div className="relative">
                    <School className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="text" 
                      required
                      value={formData.school}
                      onChange={(e) => setFormData({...formData, school: e.target.value})}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-12 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                      placeholder="مدرسة..."
                    />
                  </div>
                </div>

                {/* Area */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">المنطقة</label>
                  <div className="relative">
                    <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="text" 
                      required
                      value={formData.area}
                      onChange={(e) => setFormData({...formData, area: e.target.value})}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-12 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                      placeholder="الشيخ زايد، أكتوبر..."
                    />
                  </div>
                </div>

                {/* Package */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">نوع الاشتراك</label>
                  <select 
                    value={formData.package}
                    onChange={(e) => setFormData({...formData, package: e.target.value})}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  >
                {packages.map(pkg => (
                  <option key={pkg.id} value={pkg.name}>{pkg.name}</option>
                ))}
              </select>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="w-full py-4 mt-4 bg-primary hover:bg-slate-800 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/30 transition-all"
          >
            تأكيد الحجز
            <Send className="w-5 h-5 rotate-180" />
          </motion.button>

          {success && (
            <div className="bg-green-50 text-green-700 p-4 mt-4 rounded-xl text-center font-bold border border-green-200">
              تم إرسال بيانات الحجز بنجاح، سيتم التواصل معك قريبًا.
            </div>
          )}
        </form>
          </div>
        </div>
      </div>
    </section>
  );
}
