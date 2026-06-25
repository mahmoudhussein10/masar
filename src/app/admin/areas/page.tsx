"use client";

import { useAdmin, Area } from "@/context/AdminContext";
import { useState } from "react";
import { Plus, Edit2, Trash2, Check, X } from "lucide-react";

export default function AreasManager() {
  const { areas, setAreas } = useAdmin();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Area>>({});

  const handleEdit = (area: Area) => {
    setEditingId(area.id);
    setFormData(area);
  };

  const handleSave = () => {
    if (editingId === "new") {
      setAreas([...areas, { ...formData, id: Date.now().toString(), active: true } as Area]);
    } else {
      setAreas(areas.map(a => a.id === editingId ? { ...a, ...formData } as Area : a));
    }
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setAreas(areas.filter(a => a.id !== id));
  };

  const toggleActive = (id: string) => {
    setAreas(areas.map(a => a.id === id ? { ...a, active: !a.active } : a));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">إدارة مناطق الخدمة</h1>
          <p className="text-slate-500">قم بإضافة وتعديل المناطق التي تغطيها حافلاتنا.</p>
        </div>
        <button 
          onClick={() => { setEditingId("new"); setFormData({ name: "" }); }}
          className="bg-primary text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-5 h-5" /> إضافة منطقة
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <table className="w-full text-right">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              <th className="p-4 font-medium">اسم المنطقة</th>
              <th className="p-4 font-medium">الحالة</th>
              <th className="p-4 font-medium">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {editingId === "new" && (
              <tr className="bg-blue-50/50 dark:bg-blue-900/10">
                <td className="p-4"><input type="text" className="border p-2 rounded-lg w-full" placeholder="اسم المنطقة" value={formData.name || ""} onChange={e => setFormData({...formData, name: e.target.value})} /></td>
                <td className="p-4">-</td>
                <td className="p-4 flex gap-2">
                  <button onClick={handleSave} className="bg-green-500 text-white p-2 rounded-lg"><Check className="w-4 h-4" /></button>
                  <button onClick={() => setEditingId(null)} className="bg-slate-300 text-slate-700 p-2 rounded-lg"><X className="w-4 h-4" /></button>
                </td>
              </tr>
            )}
            
            {areas.map((area) => (
              <tr key={area.id} className="text-slate-700 dark:text-slate-300">
                {editingId === area.id ? (
                  <>
                    <td className="p-4"><input type="text" className="border p-2 rounded-lg w-full" value={formData.name || ""} onChange={e => setFormData({...formData, name: e.target.value})} /></td>
                    <td className="p-4">{area.active ? "مفعل" : "معطل"}</td>
                    <td className="p-4 flex gap-2">
                      <button onClick={handleSave} className="bg-green-500 text-white p-2 rounded-lg"><Check className="w-4 h-4" /></button>
                      <button onClick={() => setEditingId(null)} className="bg-slate-300 text-slate-700 p-2 rounded-lg"><X className="w-4 h-4" /></button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="p-4 font-bold">{area.name}</td>
                    <td className="p-4">
                      <button 
                        onClick={() => toggleActive(area.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${area.active ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-500'}`}
                      >
                        {area.active ? "مفعل" : "معطل"}
                      </button>
                    </td>
                    <td className="p-4 flex gap-2">
                      <button onClick={() => handleEdit(area)} className="text-blue-500 hover:bg-blue-50 p-2 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(area.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}