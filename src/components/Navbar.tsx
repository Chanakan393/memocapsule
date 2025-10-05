// src/components/Navbar.tsx

"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Home,
  Search,
  PlusCircle,
  Bookmark,
  User,
  Menu,
  Settings,
  AlertCircle,
  LogOut,
  Bell,
  Clock, // สำหรับ Notification Badge
} from "lucide-react";
import ProfileAvatar from "./Avatar";
import { useCapsuleStore } from "@/store/capsuleStore";

interface NavbarProps {
  onOpenCreateCapsule?: () => void;
  currentUser?: { name: string; avatar?: string };
}

export const Navbar = ({ onOpenCreateCapsule, currentUser }: NavbarProps) => {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState("/home");
  const capsules = useCapsuleStore(state => state.capsules);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    localStorage.clear();
    setMenuOpen(false);
    router.push("/login");
  };

  // Logic สำหรับ Notification Badge: นับแคปซูลที่จะเปิดในวันถัดไป
  const notificationCount = useMemo(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    // ตั้งเวลาให้เป็นเที่ยงคืนของวันถัดไป (สำหรับเทียบ)
    tomorrow.setHours(0, 0, 0, 0); 
    
    // นับแคปซูลที่มี targetDate เป็นวันพรุ่งนี้ (แจ้งเตือนล่วงหน้า 1 วัน)
    return capsules.filter(c => {
      const targetDate = new Date(c.targetDate);
      targetDate.setHours(0, 0, 0, 0); // ตั้งเวลา target date เป็นเที่ยงคืน
      
      const dayBeforeTarget = new Date(targetDate);
      dayBeforeTarget.setDate(targetDate.getDate() - 1);
      dayBeforeTarget.setHours(0, 0, 0, 0);

      // ตรวจสอบว่าวันนี้คือ 1 วันก่อนวันเปิดหรือไม่
      return today.toDateString() === dayBeforeTarget.toDateString();
    }).length;
  }, [capsules]);

  const navItems = [
    { name: "Home", icon: Home, href: "/home" },
    { name: "Search", icon: Search, href: "/search" },
    { name: "Create", icon: PlusCircle }, // modal
    { name: "Saved", icon: Bookmark, href: "/saved" },
    { name: "Profile", icon: User, href: "/profile" },
  ];

  const dropdownMenuItems = [
    { name: "Settings", icon: Settings, href: "/settings", isSeparator: true },
    {
      name: "Report Issue",
      icon: AlertCircle,
      href: "/report",
      isSeparator: true,
    },
    { name: "Log Out", icon: LogOut, isDestructive: true, isSeparator: false },
  ];

  const navLinkClass = (href?: string) => `
    flex flex-col items-center justify-center p-2 rounded-full
    text-gray-500 hover:bg-gray-100 hover:text-black
    ${activePath === href ? "text-black" : ""}
    transition-all duration-150 ease-in-out
  `;

  const iconClass = (href?: string) => `
    w-7 h-7 md:w-8 md:h-8
    ${activePath === href ? "scale-105" : "hover:scale-105"}
  `;

  const headerButtonClass =
    "p-2 rounded-full transition-colors duration-150 text-gray-500 hover:bg-gray-100 hover:text-black relative"; // Add relative for badge

  const handleNavClick = (item: (typeof navItems)[number]) => {
    if (item.name === "Create" && onOpenCreateCapsule) {
      onOpenCreateCapsule();
    } else if (item.href) {
      setActivePath(item.href);
      router.push(item.href);
    }
  };

  const handleLogoClick = () => {
    setActivePath("/home");
    router.push("/home");
  };

  const Logo = () => (
    <div
      className="cursor-pointer flex items-center justify-center"
      onClick={handleLogoClick}
    >
      <Image
        src="/export-removebg-preview.png"
        alt="Custom App Logo"
        width={40}
        height={40}
        className="w-full h-full object-contain"
      />
    </div>
  );
  
  // Component สำหรับ Bell Icon พร้อม Badge
  const NotificationButton = ({ isMobile = false }) => (
    <button className={headerButtonClass} title="Notifications">
      <Bell className={isMobile ? "w-6 h-6" : "w-6 h-6"} />
      {notificationCount > 0 && (
        <span className="absolute top-1 right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-xs text-white"></span>
      )}
    </button>
  );

  return (
    <>
      {/* Fixed Top Header */}
      <header className="fixed top-0 left-0 w-full h-14 z-40 flex items-center justify-between px-4 md:px-6 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none">
        <div className="md:hidden flex items-center gap-2">
          <NotificationButton isMobile={true} />
          {currentUser && <ProfileAvatar src={currentUser.avatar} size={28} />}
        </div>

        <div className="md:hidden flex-1 flex justify-center absolute left-1/2 transform -translate-x-1/2">
          <Logo />
        </div>

        <div className="hidden md:flex items-center gap-3 ml-auto">
          <NotificationButton />
          {currentUser && <ProfileAvatar src={currentUser.avatar} size={32} />}
        </div>

        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className={headerButtonClass.replace(' relative', '')}
            title="Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col fixed top-0 left-0 h-screen w-[70px] z-30 transition-transform duration-300">
        <div className="pt-4 pb-10 flex justify-center items-center">
          <Logo />
        </div>

        <div className="flex flex-col gap-10 items-center justify-center flex-1">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return item.name === "Create" && onOpenCreateCapsule ? (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className={navLinkClass()}
                title={item.name}
                aria-label={item.name}
              >
                <IconComponent className={iconClass()} />
              </button>
            ) : (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className={navLinkClass(item.href)}
                title={item.name}
                aria-label={item.name}
              >
                <IconComponent className={iconClass(item.href)} />
              </button>
            );
          })}
        </div>

        <div className="mb-6 mx-auto text-gray-500">
          <button onClick={toggleMenu} className={navLinkClass()} title="Menu">
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Bar */}
      <nav className="fixed bottom-0 left-0 w-full h-14 z-40 md:hidden backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div className="flex justify-around items-center h-full max-w-lg mx-auto">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return item.name === "Create" && onOpenCreateCapsule ? (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className={navLinkClass()}
                title={item.name}
                aria-label={item.name}
              >
                <IconComponent className={iconClass()} />
              </button>
            ) : (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className={navLinkClass(item.href)}
                title={item.name}
                aria-label={item.name}
              >
                <IconComponent className={iconClass(item.href)} />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Dropdown Menu Overlay */}
      {menuOpen && (
        <>
          {/* Overlay ด้านหลัง */}
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={toggleMenu}
          />

          {/* Menu */}
          <div
            className="fixed top-14 right-4 md:top-auto md:bottom-6 md:left-20 
                   bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 p-4 rounded-xl shadow-2xl 
                   flex flex-col z-50 w-64 md:w-80 border border-gray-200 dark:border-gray-700"
          >
            {dropdownMenuItems.map((item, index) => (
              <div key={index} className={`flex flex-col`}>
                <div
                  onClick={
                    item.name === "Log Out"
                      ? handleLogout
                      : () => {
                          if (item.href) router.push(item.href);
                          setMenuOpen(false);
                        }
                  }
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer ${
                    item.isDestructive
                      ? "text-red-500 hover:bg-red-100 dark:hover:bg-red-900"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.href ? (
                    <Link href={item.href} className="flex-1">{item.name}</Link>
                  ) : (
                    <span className="flex-1">{item.name}</span>
                  )}
                </div>

                {/* เส้นใต้ข้อความแยกออกมา */}
                {item.isSeparator && (
                  <hr className="border-t border-gray-200 my-1 w-full dark:border-gray-700" />
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;