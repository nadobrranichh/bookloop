import { create } from "zustand";

type User = {
  name: string | null;
  email: string | null;
  role: "user" | "admin" | null;
};

type UserStoreState = {
  user: User;
  login: (user: User) => void;
  logout: () => void;
};

const emptyUser: User = { email: "hioiiiiI@iiicom", name: null, role: null };

export const useUserStore = create<UserStoreState>()((set) => ({
  user: emptyUser,
  login: (user) => set({ user }),
  logout: () => set({ user: emptyUser }),
}));
