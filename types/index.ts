
export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  cardDescription: string;
  imageUrls: string[];
  tryOnOverlayUrl?: string;
  stock: number;
  featured: boolean;
  referenceCode: string;
  specs: ProductSpec[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ShippingInfo {
  name: string;
  email: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  priceAtPurchase: number;
  quantity: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'paid' | 'pending';
  shippingInfo: ShippingInfo;
  stripeSessionId: string;
  createdAt: Date;
}

export interface JournalPost {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  content: string[];
  imageUrl: string;
}
