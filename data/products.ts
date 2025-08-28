import { Product } from "@/types/product";

export const categories = [
  { id: "bandages", name: "Bandages", icon: "🩹" },
  { id: "wound-care", name: "Wound Care", icon: "🏥" },
  { id: "surgical-kits", name: "Surgical Kits", icon: "🔧" },
  { id: "ppe", name: "PPE", icon: "🥽" },
  { id: "gauze", name: "Gauze & Dressings", icon: "🧻" },
  { id: "tape", name: "Medical Tape", icon: "📏" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Elastic Adhesive Bandage - 2 inch",
    description:
      "High-quality elastic adhesive bandage for wound care and support. Breathable and comfortable for extended wear.",
    price: 45,
    originalPrice: 55,
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop",
    category: "bandages",
    inStock: true,
    rating: 4.8,
    reviewCount: 124,
    specifications: {
      Width: "2 inches",
      Length: "5 yards",
      Material: "Cotton blend with elastic",
      Adhesive: "Hypoallergenic",
    },
    certifications: ["ISO 13485", "CE Marked", "FDA Approved"],
    bulkPricing: [
      { minQuantity: 10, price: 42 },
      { minQuantity: 50, price: 38 },
      { minQuantity: 100, price: 35 },
    ],
  },
  {
    id: "2",
    name: "Sterile Gauze Pads - 4x4 inch",
    description:
      "Sterile gauze pads for wound dressing and cleaning. Highly absorbent and lint-free.",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=400&fit=crop",
    category: "gauze",
    inStock: true,
    rating: 4.9,
    reviewCount: 89,
    specifications: {
      Size: "4x4 inches",
      Quantity: "100 pads per pack",
      Material: "100% Cotton",
      Sterility: "Gamma sterilized",
    },
    certifications: ["ISO 13485", "CE Marked"],
    bulkPricing: [
      { minQuantity: 5, price: 115 },
      { minQuantity: 20, price: 110 },
      { minQuantity: 50, price: 105 },
    ],
  },
  {
    id: "3",
    name: "Surgical Suture Kit - Complete Set",
    description:
      "Complete surgical suture kit with various needle types and suture materials for different procedures.",
    price: 850,
    image:
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=400&fit=crop",
    category: "surgical-kits",
    inStock: true,
    rating: 4.7,
    reviewCount: 45,
    specifications: {
      Contents: "20 pieces",
      "Needle Types": "Curved, Straight",
      "Suture Materials": "Silk, Nylon, Absorbable",
      Sterilization: "ETO sterilized",
    },
    certifications: ["ISO 13485", "CE Marked", "FDA Approved"],
  },
  {
    id: "4",
    name: "N95 Respirator Masks - Box of 20",
    description:
      "NIOSH-approved N95 respirator masks providing 95% filtration efficiency against airborne particles.",
    price: 280,
    originalPrice: 320,
    image:
      "https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=400&h=400&fit=crop",
    category: "ppe",
    inStock: true,
    rating: 4.6,
    reviewCount: 203,
    specifications: {
      Quantity: "20 masks per box",
      Filtration: "95% efficiency",
      Certification: "NIOSH approved",
      Size: "Universal fit",
    },
    certifications: ["NIOSH", "CE Marked", "ISO 13485"],
    bulkPricing: [
      { minQuantity: 10, price: 270 },
      { minQuantity: 50, price: 250 },
      { minQuantity: 100, price: 230 },
    ],
  },
  {
    id: "5",
    name: "Hydrocolloid Wound Dressing - 4x4 inch",
    description:
      "Advanced hydrocolloid wound dressing for faster healing and moisture management.",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=400&fit=crop",
    category: "wound-care",
    inStock: true,
    rating: 4.8,
    reviewCount: 67,
    specifications: {
      Size: "4x4 inches",
      Quantity: "10 pieces per pack",
      Material: "Hydrocolloid",
      "Wear Time": "Up to 7 days",
    },
    certifications: ["ISO 13485", "CE Marked"],
  },
  {
    id: "6",
    name: "Medical Tape - Micropore 1 inch",
    description:
      "Gentle, breathable micropore tape for sensitive skin. Ideal for securing dressings.",
    price: 65,
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    category: "tape",
    inStock: true,
    rating: 4.5,
    reviewCount: 156,
    specifications: {
      Width: "1 inch",
      Length: "10 yards",
      Material: "Non-woven fabric",
      Adhesive: "Hypoallergenic",
    },
    certifications: ["ISO 13485", "CE Marked"],
    bulkPricing: [
      { minQuantity: 12, price: 62 },
      { minQuantity: 24, price: 58 },
      { minQuantity: 48, price: 55 },
    ],
  },
];

export const featuredProducts = products.slice(0, 4);
