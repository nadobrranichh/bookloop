import { create } from "zustand";
import type { User } from "../types";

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
