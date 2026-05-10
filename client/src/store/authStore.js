import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      loading: true,

      setUser: (user) => set({ user, isAuthenticated: !!user, loading: false }),
      setLoading: (loading) => set({ loading }),
      logout: () => set({ user: null, isAuthenticated: false, loading: false }),
    }),
    {
      name: "auth-storage", // name of the item in storage
    }
  )
);

export default useAuthStore;
