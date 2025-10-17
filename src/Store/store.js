import { create } from "zustand";

const useUserStore = create((set) => ({

    name: "",
    email: "",
    
    setUser: (user) => set({ name: user.name, email: user.email }),
    
    removeUser: () => set({ name: "", email: "" }),

}));

export default useUserStore;
