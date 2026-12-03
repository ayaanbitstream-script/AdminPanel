import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import { BrandLogo } from "../../components/BrandLogo";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/login")({
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const { theme, loginAdmin } = useAdmin();
  const isDark = theme === "dark";
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@saffronandsalt.in");
  const [password, setPassword] = useState("••••••••••••");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAdmin(email, "Ayaan");
    toast.success("Signed in to Saffron & Salt Admin");
    navigate({ to: "/public" });
  };

  return (
    <div
      className={`w-full max-w-md rounded-3xl p-8 border ${
        isDark ? "bg-[#18191D] border-white/[0.08]" : "bg-white border-black/[0.08] shadow-lg"
      }`}
    >
      <div className="flex flex-col items-center text-center mb-6">
        <BrandLogo />
        <h1 className="text-xl font-bold mt-4">Saffron &amp; Salt Admin</h1>
        <p className={`text-xs mt-1 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
          Sign in to access restaurant operations &amp; analytics
        </p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4 text-xs">
        <div>
          <label className="block mb-1.5 opacity-75">Admin Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl border outline-none ${
              isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
            }`}
          />
        </div>

        <div>
          <label className="block mb-1.5 opacity-75">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl border outline-none ${
              isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
            }`}
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-full bg-[#5B84FF] hover:bg-[#4A73F0] text-white font-semibold transition-colors cursor-pointer"
        >
          Enter Admin Console
        </button>
      </form>
    </div>
  );
}
