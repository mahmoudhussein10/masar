"use client";

import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useAdmin } from "@/context/AdminContext";

const formatPhoneNumber = (phone: string) => {
  if (!phone) return "";
  if (phone.startsWith("20") && phone.length === 12) {
    return `+20 ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8)}`;
  }
  return phone;
};

export default function Footer() {
  const { settings } = useAdmin();

  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <Image src="/logo.jpg" alt="مسار لنقل الطلاب" width={140} height={70} className="object-contain" />
            <p className="text-slate-400 leading-relaxed">
              رحلة آمنة من البيت إلى المدرسة. نوفر أفضل خدمات النقل المدرسي بأسلوب احترافي وموثوق.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">روابط سريعة</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link href="#" className="hover:text-secondary transition-colors">عن مسار</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">باقات الاشتراك</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">مناطق الخدمة</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">الأسئلة الشائعة</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">تواصل معنا</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3">
                <a href={`tel:${settings.phone}`} className="flex items-center gap-3 hover:text-secondary transition-colors">
                  <Phone className="w-5 h-5 text-secondary" />
                  <span className="dir-ltr">{formatPhoneNumber(settings.phone)}</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-secondary transition-colors">
                  <MessageCircle className="w-5 h-5 text-secondary" />
                  <span className="dir-ltr">{formatPhoneNumber(settings.whatsapp)}</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary" />
                <span>info@masar.com</span>
              </li>
              <li className="flex flex-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0" />
                <span>القاهرة، مصر</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">انضم إلينا</h4>
            <p className="text-slate-400 mb-4">كن أول من يعرف عن عروضنا وباقاتنا الجديدة.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="البريد الإلكتروني" 
                className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-secondary"
              />
              <button className="bg-secondary text-primary px-4 py-2 rounded-xl font-bold hover:bg-yellow-400 transition-colors">
                اشتراك
              </button>
            </div>
          </div>

        </div>

        <div className="text-center text-slate-500 text-sm">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} مسار لنقل الطلاب.
        </div>
      </div>
    </footer>
  );
}
