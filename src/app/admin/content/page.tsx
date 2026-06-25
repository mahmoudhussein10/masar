"use client";

import { useAdmin } from "@/context/AdminContext";
import { useState } from "react";
import { Save, Plus, X } from "lucide-react";

export default function ContentManager() {
  const { settings, setSettings } = useAdmin();
  const [formData, setFormData] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [newTrustPoint, setNewTrustPoint] = useState("");

  const handleSave = (e?: React.FormEvent) => {
    if(e) e.preventDefault();
    setSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const addTrustPoint = () => {
    if (newTrustPoint.trim() !== "") {
      setFormData({ ...formData, trustPoints: [...formData.trustPoints, newTrustPoint] });
      setNewTrustPoint("");
    }
  };

  const removeTrustPoint = (idx: number) => {
    const newPoints = [...formData.trustPoints];
    newPoints.splice(idx, 1);
    setFormData({ ...formData, trustPoints: newPoints });
  };

  const toggleSection = (key: keyof typeof formData.sections) => {
    setFormData({
      ...formData,
      sections: {
        ...formData.sections,
        [key]: !formData.sections[key]
      }
    });
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">إدارة المحتوى</h1>
        <p className="text-slate-500">قم بتعديل النصوص الأساسية وإخفاء/إظهار أقسام الموقع.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Texts Form */}
        <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 space-y-6">
          <h2 className="text-xl font-bold border-b border-slate-100 dark:border-slate-800 pb-4">النصوص الأساسية</h2>
          
          <div className="space-y-2">
            <label className="font-bold text-slate-700 dark:text-slate-300">العنوان الرئيسي (Hero Title)</label>
            <textarea 
              rows={2}
              value={formData.heroTitle}
              onChange={(e) => setFormData({...formData, heroTitle: e.target.value})}
              className="w-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-secondary"
            />
          </div>

          <div className="space-y-2">
            <label className="font-bold text-slate-700 dark:text-slate-300">الوصف (Subtitle)</label>
            <textarea 
              rows={3}
              value={formData.heroSubtitle}
              onChange={(e) => setFormData({...formData, heroSubtitle: e.target.value})}
              className="w-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-secondary"
            />
          </div>

          <div className="space-y-2">
            <label className="font-bold text-slate-700 dark:text-slate-300">نقاط الثقة (Trust Points)</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {formData.trustPoints.map((tp, idx) => (
                <div key={idx} className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full flex items-center gap-2 text-sm">
                  {tp}
                  <button type="button" onClick={() => removeTrustPoint(idx)} className="text-red-500 hover:text-red-700"><X className="w-3 h-3" /></button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newTrustPoint}
                onChange={(e) => setNewTrustPoint(e.target.value)}
                className="flex-1 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-secondary"
                placeholder="إضافة نقطة جديدة..."
              />
              <button type="button" onClick={addTrustPoint} className="bg-secondary text-primary px-4 rounded-xl hover:bg-yellow-400"><Plus className="w-5 h-5" /></button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-bold text-slate-700 dark:text-slate-300">نص التذييل (Footer)</label>
            <textarea 
              rows={2}
              value={formData.footerDesc}
              onChange={(e) => setFormData({...formData, footerDesc: e.target.value})}
              className="w-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-secondary"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
            <button 
              type="submit"
              className="bg-primary text-white px-8 py-3 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors font-bold"
            >
              <Save className="w-5 h-5" /> حفظ التغييرات
            </button>
            {saved && <span className="text-green-600 font-medium">تم الحفظ بنجاح!</span>}
          </div>
        </form>

        {/* Sections Visibility */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 space-y-6 h-fit">
          <h2 className="text-xl font-bold border-b border-slate-100 dark:border-slate-800 pb-4">ظهور الأقسام</h2>
          <div className="space-y-4">
            {Object.entries(formData.sections).map(([key, isVisible]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="font-bold text-slate-700 dark:text-slate-300 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <button 
                  type="button"
                  onClick={() => toggleSection(key as keyof typeof formData.sections)}
                  className={`w-14 h-7 rounded-full p-1 transition-colors ${isVisible ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${isVisible ? '-translate-x-7' : 'translate-x-0'}`}></div>
                </button>
              </div>
            ))}
            <button 
              type="button"
              onClick={() => handleSave()}
              className="w-full mt-4 bg-primary text-white px-8 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors font-bold"
            >
              <Save className="w-5 h-5" /> حفظ إعدادات الأقسام
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}