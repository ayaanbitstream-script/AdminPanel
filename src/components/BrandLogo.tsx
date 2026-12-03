import React from "react";

interface BrandLogoProps {
  variant?: "icon" | "full";
  isDark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "icon",
  isDark = true,
}) => {
  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Favicon / Icon Mark (Always visible) */}
      <div className="w-13 h-13 rounded-xl flex items-center justify-center shrink-0">
        {/* Replace this SVG/img with your actual favicon file e.g. <img src="/favicon.svg" ... /> */}
        <img src="/logo.png" className="text-white font-bold text-base tracking-tighter"/>
      </div>

      {/* Full Logo Wordmark (Visible only when Sidebar is maximized) */}
      {variant === "full" && (
        <div className="flex flex-col leading-none whitespace-nowrap">
          <span
            className={`text-[15px] font-bold tracking-tight ${
              isDark ? "text-white" : "text-zinc-900"
            }`}
          >
            Saffron <span className="text-[#E86A33]">&</span> Salt
          </span>
          <span
            className={`text-[10px] font-medium uppercase tracking-widest mt-0.5 ${
              isDark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            Admin Panel
          </span>
        </div>
      )}
    </div>
  );
};