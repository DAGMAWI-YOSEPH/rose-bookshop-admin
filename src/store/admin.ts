import { create } from "zustand";

export interface Product {
  id: string;
  title: string;
  author: string;
  price: number;
  salePrice?: number;
  category: string;
  description: string;
  inStock: boolean;
  isBestseller: boolean;
  isNew: boolean;
  isSale: boolean;
}

export interface Order {
  id: string;
  items: { bookId: string; title: string; quantity: number; price: number }[];
  customer: { name: string; phone: string; address: string; notes: string };
  total: number;
  paymentScreenshot: string | null;
  date: string;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
}

export interface SiteSettings {
  qrCodeImage: string;
  telebirrName: string;
  telebirrPhone: string;
  shippingFee: number;
  freeShippingThreshold: number;
  announcementBar: string;
}

interface AdminStore {
  products: Product[];
  orders: Order[];
  settings: SiteSettings;
  isDark: boolean;
  sidebarOpen: boolean;
  loadData: () => void;
  saveProducts: (products: Product[]) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  updateOrder: (id: string, status: Order["status"]) => void;
  saveSettings: (settings: SiteSettings) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}

const defaultSettings: SiteSettings = {
  qrCodeImage: "",
  telebirrName: "Rose Bookshop",
  telebirrPhone: "+251 97 527 3593",
  shippingFee: 200,
  freeShippingThreshold: 3000,
  announcementBar: "FREE AND QUICK SHIPPING STRAIGHT TO YOUR DOOR STEP",
};

export const useAdminStore = create<AdminStore>((set, get) => ({
  products: [],
  orders: [],
  settings: defaultSettings,
  isDark: false,
  sidebarOpen: true,
  loadData: () => {
    if (typeof window === "undefined") return;
    const orders = JSON.parse(localStorage.getItem("rose-orders") || "[]");
    const settings = JSON.parse(
      localStorage.getItem("rose-settings") || JSON.stringify(defaultSettings)
    );
    const savedTheme = localStorage.getItem("admin-theme");
    const isDark = savedTheme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    set({ orders, settings, isDark });
  },
  saveProducts: (products) => {
    localStorage.setItem("rose-products", JSON.stringify(products));
    set({ products });
  },
  updateProduct: (id, updates) => {
    const products = get().products.map((p) =>
      p.id === id ? { ...p, ...updates } : p
    );
    localStorage.setItem("rose-products", JSON.stringify(products));
    set({ products });
  },
  updateOrder: (id, status) => {
    const orders = get().orders.map((o) =>
      o.id === id ? { ...o, status } : o
    );
    localStorage.setItem("rose-orders", JSON.stringify(orders));
    set({ orders });
  },
  saveSettings: (settings) => {
    localStorage.setItem("rose-settings", JSON.stringify(settings));
    set({ settings });
  },
  toggleTheme: () => {
    const next = !get().isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("admin-theme", next ? "dark" : "light");
    set({ isDark: next });
  },
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));
