import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image: string;
  material?: string;
  stone?: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
}

export interface LocalOrder {
  orderNumber: string;
  date: string;
  items: string;
  total: number;
  status: string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  deliveryAddress?: string;
}

export interface ClientProfile {
  name: string;
  phone: string;
  email: string;
  address: string;
}

interface CartStore {
  cart: CartItem[];
  wishlist: WishlistItem[];
  clientProfile: ClientProfile;
  localOrders: LocalOrder[];
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  moveToCart: (wishlistItemId: string) => void;
  isInWishlist: (id: string) => boolean;
  setClientProfile: (profile: ClientProfile) => void;
  addLocalOrder: (order: LocalOrder) => void;
  updateLocalOrderStatus: (orderNumber: string, status: string) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      clientProfile: { name: "", phone: "", email: "", address: "" },
      localOrders: [],

      addToCart: (item, quantity = 1) => {
        const currentCart = get().cart;
        const existingIndex = currentCart.findIndex((i) => i.id === item.id);

        if (existingIndex > -1) {
          const updatedCart = [...currentCart];
          updatedCart[existingIndex].quantity += quantity;
          set({ cart: updatedCart });
        } else {
          set({ cart: [...currentCart, { ...item, quantity }] });
        }
      },

      removeFromCart: (id) => {
        set({ cart: get().cart.filter((item) => item.id !== id) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(id);
          return;
        }
        set({
          cart: get().cart.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ cart: [] }),

      addToWishlist: (item) => {
        const currentWishlist = get().wishlist;
        const exists = currentWishlist.some((i) => i.id === item.id);
        if (!exists) {
          set({ wishlist: [...currentWishlist, item] });
        }
      },

      removeFromWishlist: (id) => {
        set({ wishlist: get().wishlist.filter((item) => item.id !== id) });
      },

      moveToCart: (wishlistItemId) => {
        const item = get().wishlist.find((i) => i.id === wishlistItemId);
        if (item) {
          get().addToCart({
            id: item.id,
            name: item.name,
            slug: item.slug,
            price: item.price,
            image: item.image,
          });
          get().removeFromWishlist(wishlistItemId);
        }
      },

      isInWishlist: (id) => {
        return get().wishlist.some((item) => item.id === id);
      },

      setClientProfile: (profile) => set({ clientProfile: profile }),

      addLocalOrder: (order) => set({ localOrders: [order, ...get().localOrders] }),

      updateLocalOrderStatus: (orderNumber, status) =>
        set({
          localOrders: get().localOrders.map((order) =>
            order.orderNumber === orderNumber ? { ...order, status } : order
          ),
        }),
    }),
    {
      name: "aurora-cart-storage",
    }
  )
);
