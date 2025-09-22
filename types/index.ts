
export interface User {
  uid: string;
  email: string;
  displayName?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  barcode?: string; // Optional barcode
  expiryDate?: string; // Optional
}

export interface CartItem extends Product {
  cartQuantity: number;
}

export interface Customer {
    name: string;
    city: string;
    phone: string;
}

export interface Sale {
    id: string;
    customer: Customer;
    items: CartItem[];
    total: number;
    date: string;
}
