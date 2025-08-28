export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  subcategory?: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  specifications: Record<string, string>;
  certifications: string[];
  bulkPricing?: {
    minQuantity: number;
    price: number;
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  orderDate: string;
  deliveryDate?: string;
  trackingNumber?: string;
  shippingAddress: Address;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: "doctor" | "hospital_admin" | "clinic_staff" | "individual";
  organization?: string;
}
