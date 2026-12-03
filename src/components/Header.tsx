import React from "react";
import { Link } from "@tanstack/react-router";
import { Search, Settings, Bell, Sun, Moon, LogOut } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { toast } from "sonner";

export const Header: React.FC = () => {
  const { theme, toggleTheme, globalSearch, setGlobalSearch, adminUser } = useAdmin();
  const isDark = theme === "dark";

  const todayStr = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });

  return (
    <header
      className={`h-[74px] px-6 lg:px-8 flex items-center justify-between gap-4 border-b transition-colors duration-300 ${
        isDark ? "border-white/[0.06]" : "border-black/[0.06]"
      }`}
    >
      {/* Left: Search Pill + Live Date */}
      <div className="flex items-center gap-6 flex-1">
        <div
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full w-full max-w-[280px] border transition-colors ${
            isDark
              ? "bg-[#18191D] border-white/[0.06] text-zinc-200 focus-within:border-white/20"
              : "bg-white border-black/[0.08] text-zinc-800 focus-within:border-black/25"
          }`}
        >
          <Search className="w-4 h-4 text-zinc-400 shrink-0" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search"
            className="bg-transparent text-xs outline-none w-full placeholder:text-zinc-500"
          />
        </div>

        <span
          className={`hidden md:inline-block text-xs font-medium ${
            isDark ? "text-zinc-400" : "text-zinc-500"
          }`}
        >
          Today, {todayStr}
        </span>
      </div>

      {/* Right: Theme Switcher + Settings + Notifications + Avatar */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Theme Changer Toggle Button */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle Light and Dark Theme"
          className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
            isDark
              ? "bg-[#18191D] border-white/[0.08] text-zinc-200 hover:bg-[#22242A]"
              : "bg-white border-black/[0.08] text-zinc-700 hover:bg-zinc-50"
          }`}
        >
          {isDark ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Light</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Dark</span>
            </>
          )}
        </button>

        <Link
          to="/public/settings"
          title="Admin Settings"
          className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
            isDark
              ? "bg-[#18191D] border-white/[0.08] text-zinc-400 hover:text-white"
              : "bg-white border-black/[0.08] text-zinc-500 hover:text-zinc-900"
          }`}
        >
          <Settings className="w-4 h-4" />
        </Link>

        <button
          onClick={() => toast.success("Kitchen & POS systems synced (100% Frontend Mode)")}
          title="Notifications"
          className={`w-9 h-9 rounded-full flex items-center justify-center border relative transition-colors cursor-pointer ${
            isDark
              ? "bg-[#18191D] border-white/[0.08] text-zinc-400 hover:text-white"
              : "bg-white border-black/[0.08] text-zinc-500 hover:text-zinc-900"
          }`}
        >
          <Bell className="w-4 h-4" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#5B84FF] absolute top-2.5 right-2.5" />
        </button>

        <Link
          to="/auth/login"
          title="Switch Admin Account"
          className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
            isDark
              ? "bg-[#18191D] border-white/[0.08] text-zinc-400 hover:text-rose-400"
              : "bg-white border-black/[0.08] text-zinc-500 hover:text-rose-600"
          }`}
        >
          <LogOut className="w-3.5 h-3.5" />
        </Link>

        {/* Admin Avatar */}
        <Link
          to="/public/settings"
          title={adminUser?.name || "Admin"}
          className="w-9 h-9 rounded-full overflow-hidden border border-white/15 bg-gradient-to-tr from-[#5B84FF] to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0"
        >
          {adminUser?.name?.slice(0, 2).toUpperCase() || "AA"}
        </Link>
      </div>
    </header>
  );
};
