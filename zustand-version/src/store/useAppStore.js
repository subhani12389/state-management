import { create } from "zustand";

const useAppStore = create((set) => ({
  cart: {
    items: [],
    isOpen: true
  },

  user: {
    name: "Subhani",
    isLoggedIn: true
  },

  ui: {
    theme: "light",
    notification: null
  },

  addToCart: (product) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: [
          ...state.cart.items,
          product
        ]
      }
    })),

  removeFromCart: (index) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.filter(
          (_, i) => i !== index
        )
      }
    }))
}));

export default useAppStore;