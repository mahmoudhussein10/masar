import { 
  LayoutDashboard, 
  Package, 
  Map, 
  CalendarCheck, 
  LayoutTemplate, 
  MessageSquareQuote, 
  MessageCircle, 
  Users, 
  BarChart,
  FileText
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const menuItems = [
    { icon: LayoutDashboard, label: "لوحة القيادة", href: "/admin" },
    { icon: Package, label: "الباقات", href: "/admin/packages" },
    { icon: Map, label: "مناطق الخدمة", href: "/admin/areas" },
    { icon: CalendarCheck, label: "الحجوزات", href: "/admin/bookings" },
    { icon: LayoutTemplate, label: "محتوى الصفحة الرئيسية", href: "/admin/content" },
    { icon: MessageSquareQuote, label: "التقييمات", href: "/admin/testimonials" },
    { icon: MessageCircle, label: "إعدادات واتساب", href: "/admin/settings" },
    { icon: Users, label: "المستخدمين", href: "/admin/users" },
    { icon: BarChart, label: "التقارير", href: "/admin/reports" },
  ];

  return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col shadow-sm">
        <div className="h-20 flex items-center justify-center border-b border-slate-200 dark:border-slate-800 p-4">
          <Image src="/logo.jpg" alt="مسار" width={100} height={40} className="object-contain" />
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {menuItems.map((item, idx) => (
            <Link 
              key={idx} 
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-white transition-colors"
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shadow-sm shrink-0">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">إدارة النظام</h2>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-bold text-secondary hover:underline ml-4">
              العودة للموقع
            </Link>
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
              م
            </div>
            <div className="hidden md:block">
              <p className="font-bold text-sm text-slate-800 dark:text-slate-100">مدير النظام</p>
              <p className="text-xs text-slate-500">admin@masar.com</p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
      </div>
  );
}
