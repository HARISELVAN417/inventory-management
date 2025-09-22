import React, { useState, useContext } from 'react';
import type { CartItem } from '../../types';
import { ProductContext } from '../../context/ProductContext';
import { CartContext } from '../../context/CartContext';
import Modal from '../shared/Modal';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    cartItems: CartItem[];
    cartTotal: number;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, cartItems, cartTotal }) => {
    const { processSale } = useContext(ProductContext);
    const { clearCart } = useContext(CartContext);

    const [customer, setCustomer] = useState({ name: '', city: '', phone: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCustomer(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckout = (e: React.FormEvent) => {
        e.preventDefault();
        processSale({
            customer,
            items: cartItems,
            total: cartTotal,
        });
        clearCart();

        // Generate WhatsApp message
        const phone = customer.phone.startsWith('+91') ? customer.phone : `+91${customer.phone}`;
        const itemsText = cartItems.map(item => `${item.name} x ${item.cartQuantity} = ₹${(item.price * item.cartQuantity).toFixed(2)}`).join('\n');
        const message = `Bill from Inventify\n\nCustomer: ${customer.name}\nCity: ${customer.city}\n\nItems:\n${itemsText}\n\nTotal: ₹${cartTotal.toFixed(2)}\n\nThank you for your business!`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

        // Open WhatsApp
        window.open(whatsappUrl, '_blank');

        onClose();
        // Here you might show a success message/toast
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Customer Information">
            <form onSubmit={handleCheckout} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Customer Name</label>
                    <input type="text" name="name" value={customer.name} onChange={handleChange} required className="mt-1 block w-full input-style" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">City</label>
                    <input type="text" name="city" value={customer.city} onChange={handleChange} required className="mt-1 block w-full input-style" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number</label>
                    <input type="tel" name="phone" value={customer.phone} onChange={handleChange} required className="mt-1 block w-full input-style" />
                </div>

                <div className="pt-4 border-t dark:border-gray-700">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Order Summary</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Items: {cartItems.reduce((acc, item) => acc + item.cartQuantity, 0)}</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">Total: ₹{cartTotal.toFixed(2)}</p>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-slate-500">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700">Confirm Sale</button>
                </div>
            </form>
             <style>{`
                .input-style {
                    background-color: white;
                    color: #1f2937;
                    border: 1px solid #D1D5DB;
                    border-radius: 0.375rem;
                    padding: 0.5rem 0.75rem;
                    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
                }
                .dark .input-style {
                    background-color: #334155;
                    color: #F9FAFB;
                    border-color: #475569;
                }
                .dark .input-style::placeholder {
                    color: #94a3b8;
                }
                .input-style:focus {
                    outline: none;
                    border-color: #0ea5e9;
                    box-shadow: 0 0 0 2px rgba(14, 165, 233, 0.5);
                }
            `}</style>
        </Modal>
    );
};

export default CheckoutModal;
