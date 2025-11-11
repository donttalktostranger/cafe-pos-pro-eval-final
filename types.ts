
export enum UserRole {
  Admin = 'admin',
  Cashier = 'cashier',
}

export interface User {
  id: number;
  username: string;
  password?: string; // Should not be stored long-term, but needed for mock auth
  role: UserRole;
}

export enum ProductCategory {
  CoffeeBased = 'Coffee Based',
  NonCoffeeBased = 'Non-Coffee Based',
  HotEspresso = 'Hot Espresso',
  AddOns = 'Add Ons',
}

export interface ProductPrice {
  size: string;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  prices: ProductPrice[];
  stock: number;
}

export interface CartItem extends Product {
  cartId: string;
  quantity: number;
  selectedPrice: ProductPrice;
}

export interface Sale {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  date: Date;
  cashierId: number;
}
