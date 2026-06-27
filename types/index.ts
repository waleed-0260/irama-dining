export interface MenuItem {
  id: string;
  name: string;
  nameMalay?: string;
  category: string;
  description: string;
  price: number | null;
  imageLabel: string;
  isSignature?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export interface ReviewCard {
  quote: string;
  author: string;
  source: string;
  rating: number;
}

export interface NavLink {
  label: string;
  href: string;
}
