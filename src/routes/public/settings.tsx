import { createFileRoute } from "@tanstack/react-router";
import { Moon, RotateCcw, Sun } from "lucide-react";
import { useAdmin } from "../../context/AdminContext";
import { toast } from "sonner";

export const Route = createFileRoute("/public/settings")({
  component: AdminSettingsPage,
});

function AdminSettingsPage() {
  const { theme, setTheme, adminUser, resetAllData } = useAdmin();
  const isDark = theme === "dark";

  const cardSurface = isDark
    ? "bg-[#18191D] border-white/[0.06]"
    : "bg-white border-black/[0.06] shadow-xs";

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight">
          Console Settings
        </h1>
        <p className={`text-xs sm:text-sm mt-1 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
          Customize appearance theme and manage local frontend storage.
        </p>
      </div>

      {/* Theme Appearance Card */}
      <div className={`rounded-3xl p-6 border space-y-4 ${cardSurface}`}>
        <h2 className="text-base font-semibold">Appearance &amp; Theme Mode</h2>
        <p className={`text-xs ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
          Switch between the obsidian dark dashboard and crisp daylight mode.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <button
            onClick={() => setTheme("dark")}
            className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
              isDark
                ? "bg-[#121316] border-[#5B84FF] ring-2 ring-[#5B84FF]/30"
                : "bg-zinc-900 text-white border-black/10 opacity-75 hover:opacity-100"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-amber-400">
                <Moon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Obsidian Dark</div>
                <div className="text-[11px] text-zinc-400">High-contrast bento console</div>
              </div>
            </div>
            {isDark && <span className="w-2.5 h-2.5 rounded-full bg-[#5B84FF]" />}
          </button>

          <button
            onClick={() => setTheme("light")}
            className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
              !isDark
                ? "bg-[#F4F5F7] border-[#5B84FF] ring-2 ring-[#5B84FF]/30"
                : "bg-white text-zinc-900 border-white/10 opacity-85 hover:opacity-100"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                <Sun className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-zinc-900">Daylight Light</div>
                <div className="text-[11px] text-zinc-500">Clean studio surface</div>
              </div>
            </div>
            {!isDark && <span className="w-2.5 h-2.5 rounded-full bg-[#5B84FF]" />}
          </button>
        </div>
      </div>

      {/* Admin Profile Summary */}
      <div className={`rounded-3xl p-6 border space-y-3 ${cardSurface}`}>
        <h2 className="text-base font-semibold">Active Operator</h2>
        <div className="flex items-center justify-between text-xs pt-1">
          <div>
            <p className="font-semibold text-sm">{adminUser?.name || "Ayaan"}</p>
            <p className="opacity-60 mt-0.5">{adminUser?.email || "admin@saffronandsalt.in"}</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#5B84FF]/15 text-[#5B84FF] font-semibold">
            {adminUser?.role || "Super Admin"}
          </span>
        </div>
      </div>

      {/* Local Storage Reset */}
      <div className={`rounded-3xl p-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${cardSurface}`}>
        <div>
          <h2 className="text-base font-semibold">Reset Local Sandbox Data</h2>
          <p className={`text-xs mt-1 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
            Restore initial dishes, categories, orders, and table reservations.
          </p>
        </div>
        <button
          onClick={() => {
            resetAllData();
            toast.success("All local admin data restored to defaults");
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Data
        </button>
      </div>
    </div>
  );
}
