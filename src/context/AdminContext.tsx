"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Package = { id: string; name: string; price: string; features: string[]; active: boolean };
export type Area = { id: string; name: string; active: boolean };
export type Booking = { id: string; parentName: string; phone: string; studentName: string; school: string; area: string; package: string; date: string; status: "جديد" | "تم التواصل" | "مؤكد" | "ملغي" };

type Settings = {
  whatsapp: string;
  phone: string;
  email: string;
  heroTitle: string;
  heroSubtitle: string;
  trustPoints: string[];
  footerDesc: string;
  sections: {
    trustBar: boolean;
    whyMasar: boolean;
    pricing: boolean;
    areas: boolean;
    howItWorks: boolean;
    testimonials: boolean;
  };
};

type AdminState = {
  packages: Package[];
  areas: Area[];
  bookings: Booking[];
  settings: Settings;
  setPackages: (pkgs: Package[]) => void;
  setAreas: (areas: Area[]) => void;
  setBookings: (bkgs: Booking[]) => void;
  setSettings: (settings: Settings) => void;
  isHydrated: boolean;
};

const AdminContext = createContext<AdminState | undefined>(undefined);

const defaultSettings: Settings = {
  whatsapp: "201123662598",
  phone: "201123662598",
  email: "info@masar.com",
  heroTitle: "رحلة آمنة...\nمن البيت إلى المدرسة",
  heroSubtitle: "مسار توفر خدمة نقل طلاب موثوقة ومنظمة بسائقين محترفين ومتابعة دقيقة لكل رحلة.",
  trustPoints: ["سائقون موثوقون", "التزام بالمواعيد", "متابعة دقيقة", "دعم فوري"],
  footerDesc: "رحلة آمنة من البيت إلى المدرسة. نوفر أفضل خدمات النقل المدرسي بأسلوب احترافي وموثوق.",
  sections: {
    trustBar: true,
    whyMasar: true,
    pricing: true,
    areas: true,
    howItWorks: true,
    testimonials: true,
  }
};

const defaultPackages: Package[] = [
  { id: "1", name: "الذهاب فقط", price: "حسب المنطقة", features: ["التزام بالمواعيد", "خدمة عملاء", "تنظيم الرحلات"], active: true },
  { id: "2", name: "الذهاب والعودة", price: "حسب المنطقة", features: ["التزام بالمواعيد", "خدمة عملاء", "تنظيم الرحلات"], active: true },
  { id: "3", name: "العودة فقط", price: "حسب المنطقة", features: ["التزام بالمواعيد", "خدمة عملاء", "تنظيم الرحلات"], active: true },
];

const defaultAreas: Area[] = [
  { id: "1", name: "أكتوبر", active: true },
  { id: "2", name: "الشيخ زايد", active: true },
  { id: "3", name: "التجمع", active: true },
  { id: "4", name: "حدائق الأهرام", active: true },
];

export function AdminProvider({ children }: { children: ReactNode }) {
  const [packages, setPackages] = useState<Package[]>(defaultPackages);
  const [areas, setAreas] = useState<Area[]>(defaultAreas);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedPackages = localStorage.getItem('masar_packages');
    const savedAreas = localStorage.getItem('masar_areas');
    const savedBookings = localStorage.getItem('masar_bookings');
    const savedSettings = localStorage.getItem('masar_settings');

    if (savedPackages) setPackages(JSON.parse(savedPackages));
    if (savedAreas) setAreas(JSON.parse(savedAreas));
    if (savedBookings) setBookings(JSON.parse(savedBookings));
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        if (parsed.whatsapp === "201000000000") parsed.whatsapp = "201123662598";
        if (parsed.phone === "201000000000") parsed.phone = "201123662598";
        setSettings(parsed);
      } catch (e) {
        setSettings(defaultSettings);
      }
    } else {
      setSettings(defaultSettings);
    }

    setIsHydrated(true);
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('masar_packages', JSON.stringify(packages));
      localStorage.setItem('masar_areas', JSON.stringify(areas));
      localStorage.setItem('masar_bookings', JSON.stringify(bookings));
      localStorage.setItem('masar_settings', JSON.stringify(settings));
    }
  }, [packages, areas, bookings, settings, isHydrated]);

  return (
    <AdminContext.Provider value={{ packages, setPackages, areas, setAreas, bookings, setBookings, settings, setSettings, isHydrated }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error("useAdmin must be used within AdminProvider");
  return context;
}
