import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { AdminProvider } from "@/context/AdminContext";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "MASAR | مسار لنقل الطلاب",
  description: "مسار توفر خدمة نقل طلاب موثوقة ومنظمة بسائقين محترفين ومتابعة دقيقة لكل رحلة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <AdminProvider>
          {children}
        </AdminProvider>
      </body>
    </html>
  );
}
