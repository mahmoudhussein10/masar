"use client";

import { useAdmin, Package } from "@/context/AdminContext";
import { useState } from "react";
import { Plus, Edit2, Trash2, Check, X } from "lucide-react";

export default function PackagesManager() {
  const { packages, setPackages } = useAdmin();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Package>>({});

  const handleEdit = (pkg: Package) => {
    setEditingId(pkg.id);
    setFormData(pkg);
  };

  const handleSave = () => {
    if (editingId === "new") {
      setPackages([...packages, { ...formData, id: Date.now().toString(), active: true } as Package]);
    } else {
      setPackages(packages.map(p => p.id === editingId ? { ...p, ...formData } as Package : p));
    }
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setPackages(packages.filter(p => p.id !== id));
  };

  const toggleActive = (id: string) => {
    setPackages(packages.map(p => p.id === id ? { ...p, active: !p.active } : p));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">إدارة الباقات</h1>
          <p className="text-slate-500">قم بإضافة وتعديل باقات الاشتراك المتاحة للطلاب.</p>
        </div>
        <button 
          onClick={() => { setEditingId("new"); setFormData({ name: "", price: "" }); }}
          className="bg-primary text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-5 h-5" /> إضافة باقة
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <table className="w-full text-right">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              <th className="p-4 font-medium">اسم الباقة</th>
              <th className="p-4 font-medium">السعر</th>
              <th className="p-4 font-medium">الحالة</th>
              <th className="p-4 font-medium">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {editingId === "new" && (
              <tr className="bg-blue-50/50 dark:bg-blue-900/10">
                <td className="p-4"><input type="text" className="border p-2 rounded-lg w-full" placeholder="اسم الباقة" value={formData.name || ""} onChange={e => setFormData({...formData, name: e.target.value})} /></td>
                <td className="p-4"><input type="text" className="border p-2 rounded-lg w-full" placeholder="السعر" value={formData.price || ""} onChange={e => setFormData({...formData, price: e.target.value})} /></td>
                <td className="p-4">-</td>
                <td className="p-4 flex gap-2">
                  <button onClick={handleSave} className="bg-green-500 text-white p-2 rounded-lg"><Check className="w-4 h-4" /></button>
                  <button onClick={() => setEditingId(null)} className="bg-slate-300 text-slate-700 p-2 rounded-lg"><X className="w-4 h-4" /></button>
                </td>
              </tr>
            )}
            
            {packages.map((pkg) => (
              <tr key={pkg.id} className="text-slate-700 dark:text-slate-300">
                {editingId === pkg.id ? (
                  <>
                    <td className="p-4"><input type="text" className="border p-2 rounded-lg w-full" value={formData.name || ""} onChange={e => setFormData({...formData, name: e.target.value})} /></td>
                    <td className="p-4"><input type="text" className="border p-2 rounded-lg w-full" value={formData.price || ""} onChange={e => setFormData({...formData, price: e.target.value})} /></td>
                    <td className="p-4">{pkg.active ? "مفعل" : "معطل"}</td>
                    <td className="p-4 flex gap-2">
                      <button onClick={handleSave} className="bg-green-500 text-white p-2 rounded-lg"><Check className="w-4 h-4" /></button>
                      <button onClick={() => setEditingId(null)} className="bg-slate-300 text-slate-700 p-2 rounded-lg"><X className="w-4 h-4" /></button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="p-4 font-bold">{pkg.name}</td>
                    <td className="p-4 text-slate-500">{pkg.price}</td>
                    <td className="p-4">
                      <button 
                        onClick={() => toggleActive(pkg.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${pkg.active ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-500'}`}
                      >
                        {pkg.active ? "مفعل" : "معطل"}
                      </button>
                    </td>
                    <td className="p-4 flex gap-2">
                      <button onClick={() => handleEdit(pkg)} className="text-blue-500 hover:bg-blue-50 p-2 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(pkg.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg"><Trash2 className="w-4 h-4" /></button>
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