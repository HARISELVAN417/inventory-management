
import React, { createContext, useState, ReactNode, useCallback, useEffect, useContext } from 'react';
import type { Product, Sale } from '../types';
import { ref, set, onValue, update, remove } from 'firebase/database';
import { database } from '../firebaseConfig';
import { AuthContext } from './AuthContext';

interface ProductContextType {
  products: Product[];
  sales: Sale[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  processSale: (sale: Omit<Sale, 'id' | 'date'>) => void;
}

export const ProductContext = createContext<ProductContextType>({
    products: [],
    sales: [],
    addProduct: () => {},
    updateProduct: () => {},
    deleteProduct: () => {},
    processSale: () => {},
});

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);

  useEffect(() => {
    if (!user) {
      setProducts([]);
      setSales([]);
      return;
    }

    const productsRef = ref(database, `users/${user.uid}/products`);
    const salesRef = ref(database, `users/${user.uid}/sales`);

    const unsubscribeProducts = onValue(productsRef, (snapshot) => {
      const data = snapshot.val();
      const productsArray = data ? Object.values(data) as Product[] : [];
      setProducts(productsArray);
    });

    const unsubscribeSales = onValue(salesRef, (snapshot) => {
      const data = snapshot.val();
      const salesArray = data ? Object.values(data) as Sale[] : [];
      setSales(salesArray);
    });

    return () => {
      unsubscribeProducts();
      unsubscribeSales();
    };
  }, [user]);

  const addProduct = useCallback(async (productData: Omit<Product, 'id'>) => {
    if (!user) return;
    const id = productData.barcode || `prod${Date.now()}`;
    const product = { ...productData, id };
    const productRef = ref(database, `users/${user.uid}/products/${id}`);
    await set(productRef, product);
  }, [user]);

  const updateProduct = useCallback(async (updatedProduct: Product) => {
    if (!user) return;
    const productRef = ref(database, `users/${user.uid}/products/${updatedProduct.id}`);
    await set(productRef, updatedProduct);
  }, [user]);

  const deleteProduct = useCallback(async (productId: string) => {
    if (!user) return;
    const productRef = ref(database, `users/${user.uid}/products/${productId}`);
    await remove(productRef);
  }, [user]);

  const processSale = useCallback(async (saleData: Omit<Sale, 'id' | 'date'>) => {
    if (!user) return;
    const id = `sale${Date.now()}`;
    const date = new Date().toISOString();
    const sale = { ...saleData, id, date };

    // Update product quantities
    const updates: any = {};
    saleData.items.forEach(cartItem => {
      const product = products.find(p => p.id === cartItem.id);
      if (product) {
        updates[`users/${user.uid}/products/${cartItem.id}/quantity`] = product.quantity - cartItem.cartQuantity;
      }
    });

    updates[`users/${user.uid}/sales/${id}`] = sale;

    const rootRef = ref(database);
    await update(rootRef, updates);
  }, [user, products]);

  return (
    <ProductContext.Provider value={{ products, sales, addProduct, updateProduct, deleteProduct, processSale }}>
      {children}
    </ProductContext.Provider>
  );
};
