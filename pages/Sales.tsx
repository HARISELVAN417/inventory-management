import React, { useContext, useState, useCallback } from 'react';
import { ProductContext } from '../context/ProductContext';
import { CartContext } from '../context/CartContext';
import { PlusIcon, MinusIcon, TrashIcon, SearchIcon, BarcodeIcon } from '../components/shared/Icons';
import type { CartItem } from '../types';
import CheckoutModal from '../components/sales/CheckoutModal';
import BarcodeScannerModal from '../components/sales/BarcodeScannerModal';

const Cart: React.FC = () => {
    const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useContext(CartContext);
    const { products } = useContext(ProductContext);
    const [isCheckoutOpen, setCheckoutOpen] = useState(false);

    const getStockForProduct = (productId: string) => {
        return products.find(p => p.id === productId)?.quantity || 0;
    }

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg flex flex-col h-full">
            <div className="p-4 border-b dark:border-slate-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Current Sale</h2>
            </div>
            <div className="flex-grow p-4 overflow-y-auto">
                {cartItems.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-gray-500 dark:text-gray-400">Your cart is empty.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {cartItems.map((item: CartItem) => (
                            <div key={item.id} className="flex items-center space-x-3">
                                <div className="flex-grow">
                                    <p className="font-semibold text-gray-800 dark:text-gray-200">{item.name}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">₹{item.price.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button onClick={() => updateQuantity(item.id, item.cartQuantity - 1)} className="p-1.5 rounded-full bg-gray-200 dark:bg-slate-600 hover:bg-gray-300 dark:hover:bg-slate-500 transition-colors"><MinusIcon className="h-4 w-4" /></button>
                                    <span className="w-8 text-center font-medium">{item.cartQuantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                                        className="p-1.5 rounded-full bg-gray-200 dark:bg-slate-600 hover:bg-gray-300 dark:hover:bg-slate-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        disabled={item.cartQuantity >= getStockForProduct(item.id)}
                                    >
                                        <PlusIcon className="h-4 w-4" />
                                    </button>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 p-1"><TrashIcon className="h-5 w-5" /></button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            {cartItems.length > 0 && (
                <div className="p-4 border-t dark:border-slate-700 space-y-4">
                    <div className="flex justify-between text-lg font-semibold text-gray-900 dark:text-white">
                        <span>Total</span>
                        <span>₹{cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex space-x-2">
                        <button onClick={clearCart} className="w-full py-2 px-4 bg-red-600 text-white rounded-md hover:bg-red-700 shadow-sm">
                            Cancel Sale
                        </button>
                        <button onClick={() => setCheckoutOpen(true)} className="w-full py-2 px-4 bg-sky-600 text-white rounded-md hover:bg-sky-700 shadow-sm">
                            Checkout
                        </button>
                    </div>
                </div>
            )}
            <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setCheckoutOpen(false)} cartItems={cartItems} cartTotal={cartTotal} />
        </div>
    );
};


const Sales: React.FC = () => {
    const { products } = useContext(ProductContext);
    const { addToCart, cartItems } = useContext(CartContext);
    const [searchQuery, setSearchQuery] = useState('');
    const [isScannerOpen, setScannerOpen] = useState(false);

    const handleScanSuccess = useCallback((decodedText: string) => {
        setScannerOpen(false);
        // Try to find by barcode first, then by id
        const scannedProduct = products.find(p => p.barcode === decodedText) || products.find(p => p.id === decodedText);
        if (scannedProduct) {
            if (scannedProduct.quantity > 0) {
                const existingItem = cartItems.find(item => item.id === scannedProduct.id);
                if (existingItem) {
                    // check stock before increasing
                    if (existingItem.cartQuantity < scannedProduct.quantity) {
                        addToCart(scannedProduct, 1); // increment by 1
                        console.log(`Increased ${scannedProduct.name} quantity in cart.`);
                    } else {
                        alert(`Cannot add more than ${scannedProduct.quantity} of ${scannedProduct.name}`);
                    }
                } else {
                    addToCart(scannedProduct, 1);
                    console.log(`Added ${scannedProduct.name} to cart.`);
                }

            } else {
                console.log(`${scannedProduct.name} is out of stock.`);
            }
        } else {
            console.log(`Product with barcode ${decodedText} not found.`);
        }
    }, [products, cartItems, addToCart]);

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-10rem)]">
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-4 flex flex-col">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Select Products</h2>
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <SearchIcon className="h-5 w-5 text-gray-400" />
                            </span>
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full sm:w-48 pl-10 pr-4 py-2 border rounded-md bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
                                aria-label="Search products"
                            />
                        </div>
                        <button
                            onClick={() => setScannerOpen(true)}
                            className="flex items-center justify-center space-x-2 px-3 py-2 bg-slate-600 text-white rounded-md hover:bg-slate-700 dark:bg-sky-600 dark:hover:bg-sky-700 shadow-sm"
                            aria-label="Scan barcode"
                        >
                            <BarcodeIcon className="h-5 w-5" />
                            <span className="hidden sm:inline">Scan</span>
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 overflow-y-auto flex-grow pr-2">
                    {filteredProducts.map(product => (
                        <button
                            key={product.id}
                            onClick={() => addToCart(product, 1)}
                            disabled={product.quantity === 0}
                            className={`relative p-3 border rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 ${product.quantity === 0
                                    ? 'bg-red-50 dark:bg-slate-800 border-red-300 dark:border-red-700/50 cursor-not-allowed shadow-none'
                                    : 'dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700/50 hover:shadow-md'
                                }`}
                        >
                            {product.quantity === 0 && (
                                <span className="absolute top-1 right-1 text-xs font-bold text-white bg-red-600 px-2 py-0.5 rounded-full">
                                    STOCK OUT
                                </span>
                            )}
                            <p className={`font-semibold truncate text-sm ${product.quantity === 0 ? 'text-gray-400 dark:text-gray-500' : 'text-gray-800 dark:text-gray-200'}`}>{product.name}</p>
                            <p className={`text-sm ${product.quantity === 0 ? 'text-gray-400 dark:text-gray-500' : 'text-gray-500 dark:text-gray-400'}`}>₹{product.price.toFixed(2)}</p>
                        </button>
                    ))}
                    {filteredProducts.length === 0 && (
                        <p className="col-span-full text-center text-gray-500 dark:text-gray-400 mt-8">No products found.</p>
                    )}
                </div>
            </div>
            <div className="lg:col-span-1 h-full">
                <Cart />
            </div>
            <BarcodeScannerModal
                isOpen={isScannerOpen}
                onClose={() => setScannerOpen(false)}
                onScanSuccess={handleScanSuccess}
            />
        </div>
    );
};

export default Sales;
