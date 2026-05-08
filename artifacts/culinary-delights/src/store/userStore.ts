import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: { name: string; price: number; qty: number }[];
  total: number;
  payMethod: string;
  deliveryAddress: string;
  status: string;
}

export interface ReservationRecord {
  id: string;
  date: string;
  time: string;
  adults: number;
  children: number;
  tableType: string;
  tableLabel: string;
  occasion: string;
  total: number;
  payMethod: string;
  status: string;
}

export interface FavouriteItem {
  name: string;
  price: number;
  img: string;
  category: string;
}

interface UserStore {
  isLoggedIn: boolean;
  user: UserProfile;
  favourites: FavouriteItem[];
  orders: OrderRecord[];
  reservations: ReservationRecord[];

  login: (profile: UserProfile) => void;
  logout: () => void;
  updateProfile: (profile: UserProfile) => void;

  toggleFavourite: (item: FavouriteItem) => void;
  isFavourite: (name: string) => boolean;

  addOrder: (order: OrderRecord) => void;
  addReservation: (res: ReservationRecord) => void;
  clearOrders: () => void;
  clearReservations: () => void;
}

const defaultUser: UserProfile = { name: "", email: "", phone: "", address: "" };

export const useUser = create<UserStore>()(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      user: defaultUser,
      favourites: [],
      orders: [],
      reservations: [],

      login: (profile) => set({ isLoggedIn: true, user: profile }),
      logout: () => set({ isLoggedIn: false, user: defaultUser }),
      updateProfile: (profile) => set({ user: profile }),

      toggleFavourite: (item) => {
        const exists = get().favourites.find((f) => f.name === item.name);
        if (exists) {
          set((s) => ({ favourites: s.favourites.filter((f) => f.name !== item.name) }));
        } else {
          set((s) => ({ favourites: [...s.favourites, item] }));
        }
      },
      isFavourite: (name) => !!get().favourites.find((f) => f.name === name),

      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      addReservation: (res) => set((s) => ({ reservations: [res, ...s.reservations] })),
      clearOrders: () => set({ orders: [] }),
      clearReservations: () => set({ reservations: [] }),
    }),
    { name: "culinary-user" }
  )
);
