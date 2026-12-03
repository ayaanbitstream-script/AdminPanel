import React, { createContext, useContext, useEffect, useState } from "react";
import initialDishes from "../data/dishes.json";
import initialCategories from "../data/categories.json";
import initialTables from "../data/tables.json";
import type { Dishes } from "../types/dishes";
import type { Category } from "../types/category";
import type { RestaurantTable, TableReservation } from "../types/table";
import type { AdminOrder, OrderStatus } from "../types/cart";
import type { AdminUser } from "../types/auth";

export type ThemeMode = "dark" | "light";

interface AdminContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;

  // Dishes & Categories
  dishes: Dishes[];
  categories: Category[];
  addDish: (dish: Omit<Dishes, "id" | "created_at" | "updated_at">) => void;
  updateDish: (id: number, updates: Partial<Dishes>) => void;
  deleteDish: (id: number) => void;
  addCategory: (cat: Omit<Category, "id">) => void;
  deleteCategory: (id: number) => void;

  // Orders
  orders: AdminOrder[];
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  addOrder: (order: Omit<AdminOrder, "id" | "orderNumber" | "date">) => void;
  deleteOrder: (id: string) => void;

  // Tables & Reservations
  tables: RestaurantTable[];
  bookings: TableReservation[];
  updateBookingStatus: (id: string, status: TableReservation["status"]) => void;
  addBooking: (booking: Omit<TableReservation, "id">) => void;

  // Auth
  adminUser: AdminUser | null;
  loginAdmin: (email: string, name?: string) => void;
  logoutAdmin: () => void;

  // Utilities
  resetAllData: () => void;
}

const INITIAL_ORDERS: AdminOrder[] = [
  {
    id: "ord-1",
    orderNumber: "№674839",
    customerName: "Aarav Sharma",
    customerPhone: "+91 98112 45091",
    category: "Indian",
    itemsSummary: "Butter Chicken, Garlic Butter Naan Basket (2)",
    price: 660,
    date: "03.12.2026",
    payment: "UPI",
    status: "On way",
  },
  {
    id: "ord-2",
    orderNumber: "№674840",
    customerName: "Priya Nair",
    customerPhone: "+91 98201 77412",
    category: "Italian",
    itemsSummary: "Truffle Mushroom Risotto, Classic Tiramisu",
    price: 720,
    date: "03.12.2026",
    payment: "Card",
    status: "Delivered",
  },
  {
    id: "ord-3",
    orderNumber: "№674841",
    customerName: "Rohan Verma",
    customerPhone: "+91 99104 33820",
    category: "Japanese",
    itemsSummary: "Dragon Sushi Roll, Spicy Miso Ramen",
    price: 930,
    date: "03.12.2026",
    payment: "UPI",
    status: "New",
  },
  {
    id: "ord-4",
    orderNumber: "№674842",
    customerName: "Ananya Joshi",
    customerPhone: "+91 97118 60934",
    category: "Korean",
    itemsSummary: "Stone Bowl Bibimbap, Spicy Tteokbokki",
    price: 700,
    date: "03.12.2026",
    payment: "UPI",
    status: "Awaiting",
  },
  {
    id: "ord-5",
    orderNumber: "№674843",
    customerName: "Vikramaditya Rao",
    customerPhone: "+91 98450 11298",
    category: "Chinese",
    itemsSummary: "Kung Pao Chicken, Steamed Crystal Dim Sum",
    price: 650,
    date: "02.12.2026",
    payment: "Card",
    status: "Delivered",
  },
  {
    id: "ord-6",
    orderNumber: "№674844",
    customerName: "Meera Kapoor",
    customerPhone: "+91 98711 90455",
    category: "Mexican",
    itemsSummary: "Street Baja Tacos, Tableside Guacamole",
    price: 610,
    date: "02.12.2026",
    payment: "Cash",
    status: "Cancelled",
  },
  {
    id: "ord-7",
    orderNumber: "№674845",
    customerName: "Kabir Malhotra",
    customerPhone: "+91 98100 55210",
    category: "Indian",
    itemsSummary: "Hyderabadi Dum Biryani (2), Saffron Gulab Jamun",
    price: 970,
    date: "02.12.2026",
    payment: "UPI",
    status: "Delivered",
  },
  {
    id: "ord-8",
    orderNumber: "№674846",
    customerName: "Sneha Kulkarni",
    customerPhone: "+91 98220 41876",
    category: "Italian",
    itemsSummary: "Margherita Wood-Fired Pizza, Penne Arrabbiata",
    price: 770,
    date: "01.12.2026",
    payment: "UPI",
    status: "New",
  },
  {
    id: "ord-9",
    orderNumber: "№674847",
    customerName: "Devansh Singhania",
    customerPhone: "+91 98111 22334",
    category: "Japanese",
    itemsSummary: "Chicken Katsu Curry, Matcha Mochi Ice Cream",
    price: 670,
    date: "01.12.2026",
    payment: "Card",
    status: "Awaiting",
  },
  {
    id: "ord-10",
    orderNumber: "№674848",
    customerName: "Nandini Pillai",
    customerPhone: "+91 98400 77889",
    category: "Korean",
    itemsSummary: "Yangnyeom Korean Fried Chicken, Bingsu Mango Snow",
    price: 690,
    date: "30.11.2026",
    payment: "UPI",
    status: "On way",
  },
];

const INITIAL_BOOKINGS: TableReservation[] = [
  {
    id: "BK-301",
    guestName: "Devansh Singhania",
    phone: "+91 98111 22334",
    email: "devansh@example.com",
    tableNumber: 301,
    tableType: "VIP",
    guests: 4,
    date: "2026-12-03",
    time: "20:00",
    specialRequest: "Anniversary candle setup",
    status: "Confirmed",
  },
  {
    id: "BK-302",
    guestName: "Nandini Pillai",
    phone: "+91 98400 77889",
    email: "nandini@example.com",
    tableNumber: 202,
    tableType: "Gold",
    guests: 4,
    date: "2026-12-03",
    time: "20:30",
    specialRequest: "Corner window booth",
    status: "Seated",
  },
  {
    id: "BK-303",
    guestName: "Siddharth Menon",
    phone: "+91 98210 66554",
    email: "siddharth@example.com",
    tableNumber: 101,
    tableType: "Silver",
    guests: 2,
    date: "2026-12-03",
    time: "21:15",
    status: "Confirmed",
  },
  {
    id: "BK-304",
    guestName: "Tanvi Deshmukh",
    phone: "+91 98901 33445",
    email: "tanvi@example.com",
    tableNumber: 303,
    tableType: "VIP",
    guests: 8,
    date: "2026-12-04",
    time: "19:30",
    specialRequest: "Corporate family dinner",
    status: "Confirmed",
  },
];

const AdminContext = createContext<AdminContextType | null>(null);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem("ss_admin_theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  });

  const [globalSearch, setGlobalSearch] = useState("");

  const [dishes, setDishes] = useState<Dishes[]>(() => {
    const saved = localStorage.getItem("ss_admin_dishes_v1");
    return saved ? JSON.parse(saved) : (initialDishes as Dishes[]);
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem("ss_admin_categories_v1");
    return saved ? JSON.parse(saved) : (initialCategories as Category[]);
  });

  const [orders, setOrders] = useState<AdminOrder[]>(() => {
    const saved = localStorage.getItem("ss_admin_orders_v1");
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [bookings, setBookings] = useState<TableReservation[]>(() => {
    const saved = localStorage.getItem("ss_admin_bookings_v1");
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [tables] = useState<RestaurantTable[]>(initialTables as RestaurantTable[]);

  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem("ss_admin_user_v1");
    return saved
      ? JSON.parse(saved)
      : {
          id: "adm-1",
          name: "Ayaan",
          email: "admin@saffronandsalt.in",
          role: "Super Admin",
        };
  });

  useEffect(() => {
    localStorage.setItem("ss_admin_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("ss_admin_dishes_v1", JSON.stringify(dishes));
  }, [dishes]);

  useEffect(() => {
    localStorage.setItem("ss_admin_categories_v1", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("ss_admin_orders_v1", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("ss_admin_bookings_v1", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (adminUser) {
      localStorage.setItem("ss_admin_user_v1", JSON.stringify(adminUser));
    } else {
      localStorage.removeItem("ss_admin_user_v1");
    }
  }, [adminUser]);

  const toggleTheme = () => setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  const setTheme = (mode: ThemeMode) => setThemeState(mode);

  const addDish = (dish: Omit<Dishes, "id" | "created_at" | "updated_at">) => {
    const now = new Date().toISOString();
    const newDish: Dishes = {
      ...dish,
      id: Date.now(),
      image_url: dish.image,
      created_at: now,
      updated_at: now,
    };
    setDishes((prev) => [newDish, ...prev]);
  };

  const updateDish = (id: number, updates: Partial<Dishes>) => {
    setDishes((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              ...updates,
              image_url: updates.image ?? d.image_url,
              updated_at: new Date().toISOString(),
            }
          : d
      )
    );
  };

  const deleteDish = (id: number) => {
    setDishes((prev) => prev.filter((d) => d.id !== id));
  };

  const addCategory = (cat: Omit<Category, "id">) => {
    setCategories((prev) => [...prev, { ...cat, id: Date.now() }]);
  };

  const deleteCategory = (id: number) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const addOrder = (order: Omit<AdminOrder, "id" | "orderNumber" | "date">) => {
    const randomNum = Math.floor(674850 + Math.random() * 900);
    const newOrder: AdminOrder = {
      ...order,
      id: `ord-${Date.now()}`,
      orderNumber: `№${randomNum}`,
      date: new Date().toLocaleDateString("en-GB").replace(/\//g, "."),
    };
    setOrders((prev) => [newOrder, ...prev]);
  };

  const deleteOrder = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const updateBookingStatus = (id: string, status: TableReservation["status"]) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const addBooking = (booking: Omit<TableReservation, "id">) => {
    const newBooking: TableReservation = {
      ...booking,
      id: `BK-${Math.floor(305 + Math.random() * 600)}`,
    };
    setBookings((prev) => [newBooking, ...prev]);
  };

  const loginAdmin = (email: string, name = "Ayaan") => {
    setAdminUser({
      id: "adm-1",
      name,
      email,
      role: "Super Admin",
    });
  };

  const logoutAdmin = () => {
    setAdminUser(null);
  };

  const resetAllData = () => {
    setDishes(initialDishes as Dishes[]);
    setCategories(initialCategories as Category[]);
    setOrders(INITIAL_ORDERS);
    setBookings(INITIAL_BOOKINGS);
  };

  return (
    <AdminContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        globalSearch,
        setGlobalSearch,
        dishes,
        categories,
        addDish,
        updateDish,
        deleteDish,
        addCategory,
        deleteCategory,
        orders,
        updateOrderStatus,
        addOrder,
        deleteOrder,
        tables,
        bookings,
        updateBookingStatus,
        addBooking,
        adminUser,
        loginAdmin,
        logoutAdmin,
        resetAllData,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used inside AdminProvider");
  return ctx;
};
