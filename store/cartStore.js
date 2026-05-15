"use client";
import { create } from "zustand";

export const useCartStore = create((set) => ({
  cart: [],

  addToCart: (product, qty) =>
    set((state) => {
      const existing = state.cart.find((item) => item.id === product.id);

      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, qty: item.qty + qty }
              : item
          ),
        };
      }

      return {
        cart: [...state.cart, { ...product, qty }],
      };
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  clearCart: () => set({ cart: [] }),
}));