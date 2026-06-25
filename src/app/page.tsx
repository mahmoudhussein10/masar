"use client";

import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import TrustBar from "@/components/landing/TrustBar";
import WhyMasar from "@/components/landing/WhyMasar";
import Pricing from "@/components/landing/Pricing";
import ServiceAreas from "@/components/landing/ServiceAreas";
import HowItWorks from "@/components/landing/HowItWorks";
import BookingForm from "@/components/landing/BookingForm";
import Testimonials from "@/components/landing/Testimonials";
import Footer from "@/components/landing/Footer";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function Home() {
  const { settings, isHydrated } = useAdmin();

  if (!isHydrated) return null;

  return (
    <main className="min-h-screen bg-background relative">
      <Navbar />

      <Hero />
      {settings.sections.trustBar && <TrustBar />}
      {settings.sections.whyMasar && <WhyMasar />}
      {settings.sections.pricing && <Pricing />}
      {settings.sections.areas && <ServiceAreas />}
      {settings.sections.howItWorks && <HowItWorks />}
      <BookingForm />
      {settings.sections.testimonials && <Testimonials />}
      <Footer />
    </main>
  );
}
