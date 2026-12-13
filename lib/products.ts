export type Category = 'ethnic' | 'mens' | 'coords' | 'winter'
export type Size = 'S' | 'M' | 'L' | 'XL'

export type Product = {
  id: string
  name: string
  fabric: string
  price: number
  category: Category
  tag?: 'Bestseller' | 'New' | 'Limited'
  image: string
  featured: number
}

export const SIZES: Size[] = ['S', 'M', 'L', 'XL']

export const FILTERS: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ethnic', label: 'Ethnic & Festive' },
  { id: 'mens', label: "Men's Casuals" },
  { id: 'coords', label: "Women's Co-ords" },
  { id: 'winter', label: 'Winter Layers' },
]

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Noor Chikankari Kurta Set', fabric: 'Hand-embroidered Cotton Mul', price: 3499, category: 'ethnic', tag: 'Bestseller', image: '/images/p1.png', featured: 1 },
  { id: 'p2', name: 'Rust Bandhgala Nehru Jacket', fabric: 'Silk-Linen Blend', price: 4299, category: 'ethnic', tag: 'New', image: '/images/p2.png', featured: 3 },
  { id: 'p3', name: 'Dune Relaxed Linen Shirt', fabric: '100% Pure Linen', price: 2499, category: 'mens', tag: 'Bestseller', image: '/images/p3.png', featured: 2 },
  { id: 'p4', name: 'Charcoal Washed Oversized Tee', fabric: '240 GSM Organic Cotton', price: 1299, category: 'mens', image: '/images/p4.png', featured: 6 },
  { id: 'p5', name: 'Sage Cropped Linen Co-ord', fabric: '100% Pure Linen', price: 3899, category: 'coords', tag: 'New', image: '/images/p5.png', featured: 4 },
  { id: 'p6', name: 'Terracotta Satin Lounge Set', fabric: 'Modal Satin', price: 3299, category: 'coords', image: '/images/p6.png', featured: 5 },
  { id: 'p7', name: 'Camel Longline Overcoat', fabric: 'Merino Wool Blend', price: 6999, category: 'winter', tag: 'Limited', image: '/images/p7.png', featured: 7 },
  { id: 'p8', name: 'Oatmeal Cable-Knit Sweater', fabric: 'Lambswool & Cotton', price: 2899, category: 'winter', image: '/images/p8.png', featured: 8 },
]

export const FREE_SHIPPING_THRESHOLD = 1999
export const SHIPPING_FEE = 99
export const WHATSAPP_NUMBER = '917078911600'
export const STORE_UPI_ID = 'auraatelier@upi'

export const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
