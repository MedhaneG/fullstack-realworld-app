import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  email: string;
  username: string;
  bio: string | null;
  image: string | null;
  token: string;
}

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      setUser: (user) => set({ user, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false }),
    }),
    { name: 'realworld-auth' }
  )
);
