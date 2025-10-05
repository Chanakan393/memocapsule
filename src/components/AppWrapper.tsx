// src/components/AppWrapper.tsx
"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import CreateCapsuleForm from "@/components/CreateCapsuleForm";
import { CapsuleProvider } from "@/context/CapsuleContext";

// ขนาด Navbar ที่กำหนดใน Navbar.tsx
const MOBILE_NAVBAR_HEIGHT = "pt-14";
const DESKTOP_SIDEBAR_WIDTH = "md:pl-[70px]";

export default function AppWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [showCreateCapsule, setShowCreateCapsule] = useState(false);

  const NO_NAVBAR_PATHS = ["/login", "/signup"];
  const shouldShowNavbar = !NO_NAVBAR_PATHS.includes(pathname);

  return (
    <CapsuleProvider>
      {shouldShowNavbar && (
        <Navbar onOpenCreateCapsule={() => setShowCreateCapsule(true)} />
      )}

      <main
        className={`
          flex-1 min-h-screen
          ${
            shouldShowNavbar
              ? `${MOBILE_NAVBAR_HEIGHT} ${DESKTOP_SIDEBAR_WIDTH} md:pt-0`
              : ""
          } 
          transition-all duration-300
        `}
      >
        {children}
      </main>

      <CreateCapsuleForm
        show={showCreateCapsule}                // ✅ เพิ่ม show
        onClose={() => setShowCreateCapsule(false)}
      />
    </CapsuleProvider>
  );
}
