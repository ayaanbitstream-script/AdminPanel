import React from "react";
import { useAdmin } from "../context/AdminContext";

export const Footer: React.FC = () => {
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  return (
    <footer
      className={`px-6 lg:px-8 py-4 border-t text-xs flex flex-col sm:flex-row items-center justify-between gap-2 ${
        isDark
          ? "border-white/[0.05] text-zinc-500"
          : "border-black/[0.05] text-zinc-400"
      }`}
    >
      <span>Saffron &amp; Salt — Culinary Operations &amp; Admin Console</span>
      <span>Frontend Local Store • All edits persist automatically</span>
    </footer>
  );
};
