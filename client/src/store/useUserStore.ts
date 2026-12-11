import { create } from "zustand";

export type User = {
  name: string | null;
  email: string | null;
  role: "USER" | "ADMIN" | null;
  id?: number;
};

type UserStoreState = {
  user: User;
  setUser: (user: User) => void;
  logout: () => void;
};

const emptyUser: User = { email: null, name: null, role: null };

export const useUserStore = create<UserStoreState>()((set) => ({
  user: emptyUser,
  setUser: (user) => set({ user }),
  logout: () => set({ user: emptyUser }),
}));
