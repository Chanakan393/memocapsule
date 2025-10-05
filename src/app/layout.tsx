// src/app/layout.tsx (Server Component - ไม่มี "use client")
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AppWrapper from "@/components/AppWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "memory_capsule",
  description: "Create and view memory capsules.",
  // ใช้ Link/Favicon ใน metadata แทนการใส่ใน <head> โดยตรง
  icons: {
    icon: "/export-removebg-preview.png",
    shortcut: "/export-removebg-preview.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        {/* ห่อหุ้มด้วย AppWrapper ที่มี client logic */}
        <AppWrapper>
          {children}
        </AppWrapper>
      </body>
    </html>
  );
}