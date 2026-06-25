"use client";

import { Users, Bus, CalendarCheck, TrendingUp } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function AdminDashboard() {
  const { bookings, packages } = useAdmin();

  const stats = [
    { label: "إجمالي الطلاب", value: bookings.length.toString(), icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { label: "الحافلات النشطة", value: "24", icon: Bus, color: "text-green-600", bg: "bg-green-100" },
    { label: "حجوزات جديدة", value: bookings.filter(b => b.status === "جديد").length.toString(), icon: CalendarCheck, color: "text-secondary", bg: "bg-yellow-100" },
    { label: "الباقات الفعالة", value: packages.filter(p => p.active).length.toString(), icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">مرحباً بك في لوحة القيادة</h1>
        <p className="text-slate-500 dark:text-slate-400">إليك نظرة عامة على نشاط النظام اليوم.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-800 dark:text-white">{stat.value}</p>
            </div>
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.bg} ${stat.color} dark:bg-opacity-10`}>
              <stat.icon className="w-7 h-7" />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Bookings & Alerts */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Recent Bookings */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">أحدث الحجوزات</h2>
            <button className="text-sm text-primary dark:text-secondary font-medium hover:underline">عرض الكل</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="text-slate-500 border-b border-slate-100 dark:border-slate-800">
                  <th className="pb-3 font-medium">الطالب</th>
                  <th className="pb-3 font-medium">المدرسة</th>
                  <th className="pb-3 font-medium">الباقة</th>
                  <th className="pb-3 font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {bookings.slice(0, 4).map((item) => (
                  <tr key={item.id} className="text-slate-700 dark:text-slate-300">
                    <td className="py-4">{item.studentName}</td>
                    <td className="py-4">{item.school}</td>
                    <td className="py-4">{item.package}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.status === 'جديد' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500' :
                        item.status === 'تم التواصل' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500' :
                        item.status === 'مؤكد' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500' :
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-500'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr><td colSpan={4} className="text-center py-8 text-slate-500">لا توجد حجوزات حالياً</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Alerts */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">تنبيهات النظام</h2>
          <div className="space-y-4">
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border-r-4 border-red-500 rounded-lg">
              <p className="text-red-800 dark:text-red-400 font-bold text-sm">تأخير في رحلة رقم #45</p>
              <p className="text-red-600 dark:text-red-300 text-xs mt-1">تأخير متوقع 15 دقيقة بسبب الزحام.</p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border-r-4 border-green-500 rounded-lg">
              <p className="text-green-800 dark:text-green-400 font-bold text-sm">تم تأكيد 5 حجوزات جديدة</p>
              <p className="text-green-600 dark:text-green-300 text-xs mt-1">منذ ساعتين</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
