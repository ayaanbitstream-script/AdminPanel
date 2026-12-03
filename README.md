<div align="center">
  <img width="110" alt="Saffron & Salt Admin Logo" src="https://github.com/user-attachments/assets/3f8f5319-74a3-4025-8e09-337f47468342" />

  <h1>Saffron & Salt — Admin Panel</h1>
  <h3>A modern restaurant operations, order & table management dashboard</h3>

  <p>
    <img src="https://img.shields.io/badge/status-active-2ea44f?style=flat-square" alt="Status" />
    <img src="https://img.shields.io/badge/license-private-lightgrey?style=flat-square" alt="License" />
    <img src="https://img.shields.io/badge/PRs-welcome-blueviolet?style=flat-square" alt="PRs Welcome" />
  </p>

  <br />

  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,vitest,npm,git,github&theme=dark" alt="Tech stack icons" />
</div>

---

## About

**Saffron & Salt Admin Panel** is the internal management dashboard for the Saffron & Salt restaurant ecosystem. Built for restaurant managers and staff, it provides real-time visibility into incoming orders, menu items, categories, table bookings, and system settings. Engineered with **React 19**, **TypeScript**, and **TanStack Router's file-based routing** with automatic **code splitting**, it features a collapsible desktop rail & mobile drawer navigation, built-in **Dark/Light theme switching**, and modular API integration.

---

## Features

| Feature | Description |
| :--- | :--- |
| 📊 **Operations Overview** | Real-time dashboard metrics for daily revenue, active orders, and table occupancy |
| 🧾 **Order Management** | Track, filter, and update incoming customer orders across preparation & delivery stages |
| 🍽️ **Menu & Dish Control** | Add, edit, toggle availability, and manage pricing for restaurant dishes |
| 🗂️ **Category Management** | Organize and structure menu categories dynamically |
| 📅 **Table Bookings** | Monitor reservations, manage seating capacity, and approve or update bookings |
| 🌓 **Dark & Light Theme** | Seamless theme switching powered by `AdminContext` with persistent UI styling |
| 🧭 **Adaptive Sidebar** | Collapsible desktop icon/full rail with dynamic `BrandLogo` and auto-hidden mobile drawer |
| ⚙️ **Admin Settings** | Configure restaurant hours, operational preferences, and admin profile settings |
| 🚀 **File-based Routing** | Auto code-split admin routes managed via `@tanstack/router-plugin` |

---

## Tech Stack

<table>
  <tr>
    <td valign="top" width="50%">

**Core**
- ⚛️ React 19
- 🔷 TypeScript
- ⚡ Vite 7
- 🧭 TanStack Router (file-based)
- 🎨 Tailwind CSS v4

    </td>
    <td valign="top" width="50%">

**Supporting Libraries**
- 🌐 Axios — API client & base configuration
- 🎬 Framer Motion — UI & layout transitions
- 🎯 Lucide React — Clean dashboard iconography
- 🔔 Sonner — Operational toast notifications
- 🧪 Vitest + Testing Library — Unit & component testing

    </td>
  </tr>
</table>

---

## Project Structure

```text
saffron-and-salt-admin/
├── public/                        # Static assets (images, favicon)
├── src/
│   ├── api/                       # Admin API service modules
│   │   ├── auth.ts                # Admin login & session authentication
│   │   ├── base.ts                # Base API configuration & interceptors
│   │   ├── orders.ts              # Order listing & status update endpoints
│   │   ├── category.ts            # Menu category CRUD endpoints
│   │   ├── dishes.ts              # Dish catalog & availability endpoints
│   │   └── table.ts               # Table management & reservation endpoints
│   │
│   ├── components/                # Reusable Dashboard UI components
│   │   ├── BrandLogo.tsx          # Responsive Saffron & Salt logo (icon & full variants)
│   │   ├── Sidebar.tsx            # Collapsible desktop sidebar & mobile drawer
│   │   └── ProtectedRoute.tsx     # Auth guard wrapper for admin views
│   │
│   ├── context/                   # Global React contexts
│   │   └── AdminContext.tsx       # Theme state (dark/light) & admin session state
│   │
│   ├── data/                      # Local structured JSON datasets / mocks
│   │   ├── categories.json        # Menu categories data
│   │   ├── dishes.json            # Full menu & dish details data
│   │   ├── orders.json            # Sample order records
│   │   └── tables.json            # Restaurant table layouts & booking slots
│   │
│   ├── routes/                    # File-based routes (TanStack Router)
│   │   ├── __root.tsx             # Root layout shell
│   │   ├── index.tsx              # Entry redirect route
│   │   ├── auth/                  # /auth authentication routes
│   │   │   ├── route.tsx          # Auth layout wrapper
│   │   │   └── login.tsx          # Admin login page
│   │   └── public/                # Admin dashboard layout & routes
│   │       ├── route.tsx          # Admin shell wrapper (Sidebar + Main Viewport)
│   │       ├── index.tsx          # Overview & analytics dashboard
│   │       ├── orders.tsx         # Order list & status management
│   │       ├── menu.tsx           # Menu & dishes management
│   │       ├── categories.tsx     # Category management
│   │       ├── tables.tsx         # Table bookings & floor overview
│   │       └── settings.tsx       # Restaurant & panel settings
│   │
│   ├── types/                     # TypeScript interfaces & types
│   │   ├── auth.ts
│   │   ├── order.ts
│   │   ├── category.ts
│   │   ├── dishes.ts
│   │   └── table.ts
│   │
│   ├── App.css                    # Component-level custom styles
│   ├── styles.css                 # Global styles & Tailwind CSS v4 imports
│   ├── main.tsx                   # Application entry point
│   └── routeTree.gen.ts           # Auto-generated TanStack Router tree
│
├── vite.config.ts
├── tsconfig.json
└── package.json