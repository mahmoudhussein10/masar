"use client";

import { useAdmin, Booking } from "@/context/AdminContext";
import { useState } from "react";
import { Trash2, Search, Filter } from "lucide-react";

export default function BookingsManager() {
  const { bookings, setBookings } = useAdmin();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const handleUpdateStatus = (id: string, status: Booking["status"]) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
  };

  const handleDelete = (id: string) => {
    setBookings(bookings.filter(b => b.id !== id));
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = 
      b.parentName.includes(searchTerm) || 
      b.phone.includes(searchTerm) || 
      b.school.includes(searchTerm) || 
      b.area.includes(searchTerm);
    const matchesStatus = filterStatus === "all" || b.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">إدارة الحجوزات</h1>
        <p className="text-slate-500">ابحث، فلتر، وقم بتغيير حالات الحجوزات الواردة.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="بحث بالاسم، الهاتف، المدرسة، المنطقة..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-1 focus:ring-secondary"
          />
        </div>
        <div className="relative md:w-64">
          <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-1 focus:ring-secondary appearance-none cursor-pointer"
          >
            <option value="all">جميع الحالات</option>
            <option value="جديد">جديد</option>
            <option value="تم التواصل">تم التواصل</option>
            <option value="مؤكد">مؤكد</option>
            <option value="ملغي">ملغي</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right min-w-[1000px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700">
                <th className="p-4 font-medium">التاريخ</th>
                <th className="p-4 font-medium">ولي الأمر</th>
                <th className="p-4 font-medium">الهاتف</th>
                <th className="p-4 font-medium">الطالب / المدرسة / المنطقة</th>
                <th className="p-4 font-medium">الباقة</th>
                <th className="p-4 font-medium">الحالة</th>
                <th className="p-4 font-medium">حذف</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 text-sm text-slate-500">{booking.date}</td>
                  <td className="p-4 font-bold">{booking.parentName}</td>
                  <td className="p-4 dir-ltr text-right">{booking.phone}</td>
                  <td className="p-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-sm">{booking.studentName}</span>
                      <span className="text-xs text-slate-500">{booking.school} - {booking.area}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-xs">{booking.package}</span>
                  </td>
                  <td className="p-4">
                    <select 
                      value={booking.status}
                      onChange={(e) => handleUpdateStatus(booking.id, e.target.value as Booking["status"])}
                      className={`text-xs font-bold px-3 py-1.5 rounded-xl border focus:outline-none cursor-pointer ${
                        booking.status === 'جديد' ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400' : 
                        booking.status === 'تم التواصل' ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400' :
                        booking.status === 'مؤكد' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400' :
                        'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400'
                      }`}
                    >
                      <option value="جديد">جديد</option>
                      <option value="تم التواصل">تم التواصل</option>
                      <option value="مؤكد">مؤكد</option>
                      <option value="ملغي">ملغي</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <button onClick={() => handleDelete(booking.id)} title="حذف" className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
              {filteredBookings.length === 0 && (
                <tr><td colSpan={7} className="text-center py-12 text-slate-500">لا توجد نتائج مطابقة للبحث</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}