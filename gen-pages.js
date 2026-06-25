const fs = require('fs');
const path = require('path');
const pages = [
  { path: "packages", title: "الباقات" },
  { path: "areas", title: "مناطق الخدمة" },
  { path: "bookings", title: "الحجوزات" },
  { path: "content", title: "محتوى الصفحة الرئيسية" },
  { path: "testimonials", title: "التقييمات" },
  { path: "settings", title: "إعدادات واتساب" },
  { path: "users", title: "المستخدمين" },
  { path: "reports", title: "التقارير" }
];

pages.forEach(p => {
  const dir = path.join('src', 'app', 'admin', p.path);
  fs.mkdirSync(dir, { recursive: true });
  const content = `export default function Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">${p.title}</h1>
      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
        <p className="text-slate-500">هذه الصفحة قيد التطوير وسيتم إضافة محتوى وأدوات إدارة ${p.title} قريباً.</p>
      </div>
    </div>
  );
}`;
  fs.writeFileSync(path.join(dir, 'page.tsx'), content);
});
console.log("Admin pages created successfully!");
