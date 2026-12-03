import { Outlet, createRootRoute } from "@tanstack/react-router";
import "../App.css";
import { Toaster } from "sonner";
import { AdminProvider } from "../context/AdminContext";

export const Route = createRootRoute({
  component: () => (
    <AdminProvider>
      <Outlet />
      <Toaster position="bottom-right" richColors />
    </AdminProvider>
  ),
});
