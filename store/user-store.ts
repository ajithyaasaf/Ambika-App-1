import { create } from "zustand";
import { User, Order, Address } from "@/types/product";

interface UserStore {
  user: User | null;
  orders: Order[];
  addresses: Address[];
  setUser: (user: User) => void;
  addOrder: (order: Order) => void;
  addAddress: (address: Address) => void;
  updateAddress: (address: Address) => void;
  setDefaultAddress: (addressId: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>((set, get) => ({
  user: {
    id: "1",
    name: "Dr. Selvaa Kumar",
    phone: "+91 98765 43210",
    email: "selvaa@hospital.com",
    role: "doctor",
    organization: "City General Hospital",
  },
  orders: [
    {
      id: "ORD001",
      items: [
        {
          product: {
            id: "1",
            name: "Elastic Adhesive Bandage - 2 inch",
            price: 45,
            image:
              "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop",
          } as any,
          quantity: 5,
        },
      ],
      total: 225,
      status: "delivered",
      orderDate: "2024-01-15",
      deliveryDate: "2024-01-18",
      trackingNumber: "AMB123456789",
      shippingAddress: {
        id: "1",
        name: "Dr. Selvaa Kumar",
        phone: "+91 98765 43210",
        addressLine1: "City General Hospital",
        addressLine2: "Medical Supplies Department",
        city: "Chennai",
        state: "Tamil Nadu",
        pincode: "600001",
        isDefault: true,
      },
    },
  ],
  addresses: [
    {
      id: "1",
      name: "Dr. Selvaa Kumar",
      phone: "+91 98765 43210",
      addressLine1: "City General Hospital",
      addressLine2: "Medical Supplies Department",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600001",
      isDefault: true,
    },
  ],

  setUser: (user: User) => {
    set({ user });
  },

  addOrder: (order: Order) => {
    set((state) => ({
      orders: [order, ...state.orders],
    }));
  },

  addAddress: (address: Address) => {
    set((state) => ({
      addresses: [...state.addresses, address],
    }));
  },

  updateAddress: (address: Address) => {
    set((state) => ({
      addresses: state.addresses.map((addr) =>
        addr.id === address.id ? address : addr
      ),
    }));
  },

  setDefaultAddress: (addressId: string) => {
    set((state) => ({
      addresses: state.addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === addressId,
      })),
    }));
  },

  logout: () => {
    set({ user: null, orders: [], addresses: [] });
  },
}));
