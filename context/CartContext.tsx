import React, { createContext, useState, ReactNode, useCallback, useContext } from 'react';
import type { Product, CartItem } from '../types';
import { ProductContext } from './ProductContext';


interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

export const CartContext = createContext<CartContextType>({
    cartItems: [],
    addToCart: () => {},
    updateQuantity: () => {},
    removeFromCart: () => {},
    clearCart: () => {},
    cartTotal: 0,
    itemCount: 0,
});

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { products } = useContext(ProductContext);

  const addToCart = useCallback((product: Product, quantity: number) => {
    setCartItems(prevItems => {
        const productInStock = products.find(p => p.id === product.id);
        if (!productInStock) return prevItems;

        const existingItem = prevItems.find(item => item.id === product.id);
        const currentCartQuantity = existingItem ? existingItem.cartQuantity : 0;

        const newQuantity = currentCartQuantity + quantity;

        if (newQuantity > productInStock.quantity) {
          // In a real app, you might show a toast notification here.
          alert(`Cannot add more than ${productInStock.quantity} of ${product.name}.`);
          return prevItems;
        }

        if (existingItem) {
            return prevItems.map(item => 
                item.id === product.id 
                ? { ...item, cartQuantity: newQuantity }
                : item
            );
        }
        return [...prevItems, { ...product, cartQuantity: quantity }];
    });
  }, [products]);

  const updateQuantity = useCallback((productId: string, newQuantity: number) => {
      setCartItems(prev => {
        const productInStock = products.find(p => p.id === productId);
        if (!productInStock) return prev;

        if (newQuantity > productInStock.quantity) {
             alert(`Only ${productInStock.quantity} of this item are in stock.`);
             return prev.map(item => item.id === productId ? { ...item, cartQuantity: productInStock.quantity } : item);
        }

        if (newQuantity <= 0) {
            return prev.filter(item => item.id !== productId);
        }

        return prev.map(item => 
            item.id === productId ? { ...item, cartQuantity: newQuantity } : item
        );
      });
  }, [products]);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  }, []);
  
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.cartQuantity, 0);
  const itemCount = cartItems.reduce((count, item) => count + item.cartQuantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart, cartTotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};