import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Sidebar } from "../../components/Sidebar";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { useAdmin } from "../../context/AdminContext";

export const Route = createFileRoute("/public")({
  component: AdminLayout,
});

function AdminLayout() {
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen flex transition-colors duration-300 ${
        isDark ? "bg-[#0D0E11] text-[#F5F6F8]" : "bg-[#F4F5F7] text-[#111827]"
      }`}
    >
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-5 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
