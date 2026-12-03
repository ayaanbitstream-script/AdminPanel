import React, { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Compass,
  FileText,
  LayoutGrid,
  UtensilsCrossed,
  CalendarClock,
  Settings,
  Sun,
  Moon,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { BrandLogo } from "./BrandLogo";

export const Sidebar: React.FC = () => {
  const { theme, toggleTheme } = useAdmin();
  const location = useLocation();
  const isDark = theme === "dark";

  // Desktop expand/collapse state (false = minimized icons-only, true = maximized with titles)
  const [isExpanded, setIsExpanded] = useState(false);
  // Mobile drawer open/close state (auto-hidden on mobile by default)
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Auto-close mobile drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const navItems = [
    { to: "/public", label: "Overview", icon: Compass, exact: true },
    { to: "/public/orders", label: "Order List", icon: FileText, exact: false },
    { to: "/public/menu", label: "Menu & Dishes", icon: UtensilsCrossed, exact: false },
    { to: "/public/categories", label: "Categories", icon: LayoutGrid, exact: false },
    { to: "/public/tables", label: "Table Bookings", icon: CalendarClock, exact: false },
    { to: "/public/settings", label: "Settings", icon: Settings, exact: false },
  ];

  // On mobile drawer, always show full labels and full logo
  const showFull = isExpanded || isMobileOpen;

  return (
    <>
      {/* Mobile Header / Floating Trigger (Visible only on mobile < md) */}
      <div
        className={`md:hidden fixed top-0 left-0 right-0 z-30 h-14 px-4 flex items-center justify-between border-b backdrop-blur-md ${
          isDark
            ? "bg-[#121316]/90 border-white/[0.06] text-white"
            : "bg-white/90 border-black/[0.06] text-zinc-900"
        }`}
      >
        <Link to="/public" className="flex items-center">
          <BrandLogo variant="full" isDark={isDark} />
        </Link>

        <button
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open Navigation Menu"
          className={`p-2 rounded-xl border transition-colors ${
            isDark
              ? "bg-[#1B1D22] border-white/10 text-zinc-200 hover:bg-[#252830]"
              : "bg-zinc-100 border-black/10 text-zinc-800 hover:bg-zinc-200"
          }`}
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-dvh shrink-0 flex flex-col justify-between py-5 border-r select-none transition-all duration-300 ease-in-out ${
          // Mobile slide-in/out vs Desktop always visible
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } ${
          // Width switching
          showFull ? "w-[240px] px-3.5" : "w-[74px] items-center px-2"
        } ${
          isDark
            ? "bg-[#121316] border-white/[0.06]"
            : "bg-white border-black/[0.06]"
        }`}
      >
        {/* Top Section: Brand Logo + Toggle + Navigation */}
        <div className={`flex flex-col gap-6 ${showFull ? "w-full" : "items-center"}`}>
          {/* Brand Logo Header */}
          <div
            className={`relative flex items-center ${
              showFull ? "justify-between px-1.5" : "justify-center"
            }`}
          >
            <Link
              to="/public"
              title="Saffron & Salt Admin"
              className="flex items-center overflow-hidden"
            >
              <BrandLogo variant={showFull ? "full" : "icon"} isDark={isDark} />
            </Link>

            {/* Desktop Minimize / Maximize Button */}
            <button
              onClick={() => setIsExpanded((prev) => !prev)}
              title={isExpanded ? "Minimize Sidebar" : "Maximize Sidebar"}
              className={`hidden md:flex items-center justify-center rounded-full border transition-all cursor-pointer ${
                showFull
                  ? "w-6 h-6"
                  : "absolute -right-4 top-1/2 -translate-y-1/2 w-5 h-5 shadow-md"
              } ${
                isDark
                  ? "bg-[#1E2025] border-white/10 text-zinc-400 hover:text-white hover:bg-[#282B33]"
                  : "bg-zinc-100 border-black/10 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200"
              }`}
            >
              {isExpanded ? (
                <ChevronLeft className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>

            {/* Mobile Close Drawer Button */}
            <button
              onClick={() => setIsMobileOpen(false)}
              aria-label="Close Navigation Menu"
              className={`md:hidden p-1.5 rounded-lg border ${
                isDark
                  ? "bg-[#1E2025] border-white/10 text-zinc-400 hover:text-white"
                  : "bg-zinc-100 border-black/10 text-zinc-600 hover:text-zinc-900"
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Rail */}
          <nav className={`flex flex-col gap-2 ${showFull ? "w-full" : "items-center"}`}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? location.pathname === item.to || location.pathname === `${item.to}/`
                : location.pathname.startsWith(item.to);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  title={!showFull ? item.label : undefined}
                  className={`group relative flex items-center transition-all duration-200 ${
                    showFull
                      ? "w-full h-11 px-3.5 rounded-xl gap-3.5 justify-start"
                      : "w-11 h-11 rounded-full justify-center"
                  } ${
                    isActive
                      ? isDark
                        ? "bg-[#F5F6F8] text-[#111214] shadow-lg shadow-white/10"
                        : "bg-[#141518] text-white shadow-md"
                      : isDark
                      ? "text-zinc-400 hover:text-white hover:bg-white/[0.07]"
                      : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  <Icon
                    className="w-[19px] h-[19px] shrink-0"
                    strokeWidth={isActive ? 2.2 : 1.8}
                  />

                  {/* Tab Title when Maximized */}
                  {showFull && (
                    <span className="text-sm font-medium tracking-tight truncate">
                      {item.label}
                    </span>
                  )}

                  {/* Hover Tooltip (Only shown when Minimized on Desktop) */}
                  {!showFull && (
                    <span
                      className={`pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-14 px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap z-50 shadow-lg ${
                        isDark
                          ? "bg-[#22242A] text-white border border-white/10"
                          : "bg-zinc-900 text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Theme Toggle Pill */}
        <div className={`flex flex-col ${showFull ? "w-full" : "items-center"}`}>
          <button
            onClick={toggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className={`flex items-center transition-all cursor-pointer border ${
              showFull
                ? "w-full h-11 px-3.5 rounded-xl gap-3 justify-start"
                : "w-11 h-11 rounded-full justify-center"
            } ${
              isDark
                ? "bg-[#1B1D22] border-white/10 text-amber-400 hover:bg-[#252830]"
                : "bg-zinc-100 border-black/10 text-indigo-600 hover:bg-zinc-200"
            }`}
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px] shrink-0" />
            ) : (
              <Moon className="w-[18px] h-[18px] shrink-0" />
            )}
            {showFull && (
              <span
                className={`text-sm font-medium truncate ${
                  isDark ? "text-zinc-200" : "text-zinc-800"
                }`}
              >
                {isDark ? "Light Mode" : "Dark Mode"}
              </span>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};