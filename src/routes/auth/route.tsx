import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useAdmin } from "../../context/AdminContext";

export const Route = createFileRoute("/auth")({
  component: AuthLayout,
});

function AuthLayout() {
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 transition-colors ${
        isDark ? "bg-[#0D0E11] text-[#F5F6F8]" : "bg-[#F4F5F7] text-[#111827]"
      }`}
    >
      <Outlet />
    </div>
  );
}
