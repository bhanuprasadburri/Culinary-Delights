import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  name: string;
  price: number;
  qty: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (name: string, price: number) => void;
  removeItem: (name: string) => void;
  deleteItem: (name: string) => void;
  clearCart: () => void;
  total: () => number;
  count: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (name, price) => {
        const existing = get().items.find((i) => i.name === name);
        if (existing) {
          set((s) => ({
            items: s.items.map((i) =>
              i.name === name ? { ...i, qty: i.qty + 1 } : i
            ),
          }));
        } else {
          set((s) => ({ items: [...s.items, { name, price, qty: 1 }] }));
        }
      },
      removeItem: (name) =>
        set((s) => {
          const item = s.items.find((i) => i.name === name);
          if (!item) return s;
          if (item.qty <= 1) {
            return { items: s.items.filter((i) => i.name !== name) };
          }
          return {
            items: s.items.map((i) =>
              i.name === name ? { ...i, qty: i.qty - 1 } : i
            ),
          };
        }),
      deleteItem: (name) =>
        set((s) => ({ items: s.items.filter((i) => i.name !== name) })),
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
      count: () => get().items.reduce((sum, i) => sum + i.qty, 0),
    }),
    { name: "culinary-cart" }
  )
);
