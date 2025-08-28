import { create } from "zustand";
import { Product } from "@/types/product";

interface WishlistStore {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  addToCart: (product: Product) => void;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  items: [],

  addItem: (product: Product) => {
    set((state) => {
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        return state; // Already in wishlist
      }

      return {
        items: [...state.items, product],
      };
    });
  },

  removeItem: (productId: string) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId),
    }));
  },

  isInWishlist: (productId: string) => {
    return get().items.some((item) => item.id === productId);
  },

  clearWishlist: () => {
    set({ items: [] });
  },

  addToCart: (product: Product) => {
    // This will be connected to the cart store
    // For now, we'll just remove it from wishlist
    get().removeItem(product.id);
  },
}));
