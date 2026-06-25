"use client";

import { useAdmin } from "@/context/AdminContext";
import { useState } from "react";
import { Save } from "lucide-react";

export default function SettingsManager() {
  const { settings, setSettings } = useAdmin();
  const [formData, setFormData] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">إعدادات النظام</h1>
        <p className="text-slate-500">تعديل رقم الواتساب والنصوص الأساسية في الموقع.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 space-y-6">
        
        <div className="space-y-2">
          <label className="font-bold text-slate-700 dark:text-slate-300">رقم الواتساب لاستقبال الحجوزات</label>
          <input 
            type="text" 
            value={formData.whatsapp}
            onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
            className="w-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 dir-ltr text-right focus:outline-none focus:ring-1 focus:ring-secondary"
            placeholder="مثال: 201000000000"
          />
          <p className="text-xs text-slate-500">اكتب الرقم شاملاً كود الدولة بدون علامة (+).</p>
        </div>

        <div className="space-y-2">
          <label className="font-bold text-slate-700 dark:text-slate-300">النص التعريفي في الرئيسية (Subheadline)</label>
          <textarea 
            rows={4}
            value={formData.heroSubtitle}
            onChange={(e) => setFormData({...formData, heroSubtitle: e.target.value})}
            className="w-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-secondary"
            placeholder="النص الذي يظهر تحت العنوان الرئيسي..."
          />
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
          <button 
            type="submit"
            className="bg-primary text-white px-8 py-3 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors font-bold"
          >
            <Save className="w-5 h-5" /> حفظ التغييرات
          </button>
          
          {saved && (
            <span className="text-green-600 font-medium">تم الحفظ بنجاح!</span>
          )}
        </div>
      </form>
    </div>
  );
}