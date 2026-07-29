"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const { settings, isHydrated } = useAdmin();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  const navLinks = [
    { name: "الرئيسية", href: "#" },
    { name: "الباقات", href: "#pricing" },
    { name: "مناطق الخدمة", href: "#areas" },
  ];

  if (!isHydrated) return null;

  return (
    <>
      <motion.header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-3 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl shadow-md border-b border-slate-200/50 dark:border-slate-800/50' : 'py-6 bg-transparent'}`}
      >
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image 
                src="/logo.jpg" 
                alt="مسار" 
                width={140} 
                height={50} 
                className={`object-contain rounded-xl shadow-lg transition-all duration-300 h-auto ${isScrolled ? 'w-24 md:w-32' : 'w-28 md:w-36'}`} 
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className={`hidden md:flex items-center gap-8 text-base font-bold transition-colors ${isScrolled ? 'text-slate-800 dark:text-slate-100' : 'text-white'}`}>
              {navLinks.map((link, idx) => (
                <Link key={idx} href={link.href} className="hover:text-secondary transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4">
              <a 
                href={`https://wa.me/${settings.whatsapp}`} 
                target="_blank" 
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30"
                title="تواصل معنا عبر واتساب"
              >
                <MessageCircle className="w-6 h-6" />
              </a>
              <Link 
                href="#booking" 
                className="bg-secondary text-primary px-8 py-3 rounded-full font-bold text-sm hover:bg-yellow-400 transition-all shadow-lg shadow-secondary/30"
              >
                احجز الآن
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button 
              className={`md:hidden p-2 rounded-xl transition-colors ${isScrolled ? 'text-slate-800' : 'text-white bg-white/10 backdrop-blur-sm'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>

          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white dark:bg-slate-950 pt-28 px-6 md:hidden">
          <div className="flex flex-col gap-6 text-xl font-bold text-slate-800 dark:text-white">
            {navLinks.map((link, idx) => (
              <Link 
                key={idx} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="pb-4 border-b border-slate-100 dark:border-slate-800"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="#booking" 
              onClick={() => setMobileMenuOpen(false)}
              className="bg-secondary text-primary px-6 py-4 rounded-xl text-center shadow-md mt-4"
            >
              احجز الآن
            </Link>
            <a 
              href={`https://wa.me/${settings.whatsapp}`} 
              target="_blank" 
              rel="noreferrer"
              className="bg-green-500 text-white px-6 py-4 rounded-xl text-center shadow-md flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-6 h-6" />
              تواصل عبر واتساب
            </a>
          </div>
        </div>
      )}
    </>
  );
}
