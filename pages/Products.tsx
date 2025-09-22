import React, { useState, useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import type { Product } from '../types';
import ProductForm from '../components/products/ProductForm';
import { PlusIcon, EditIcon, TrashIcon, SearchIcon } from '../components/shared/Icons';

const Products: React.FC = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useContext(ProductContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [productToEdit, setProductToEdit] = useState<Product | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const handleAddProduct = () => {
        setProductToEdit(null);
        setIsModalOpen(true);
    };

    const handleEditProduct = (product: Product) => {
        setProductToEdit(product);
        setIsModalOpen(true);
    };

    const handleSaveProduct = (productData: Omit<Product, 'id'> | Product) => {
        if ('id' in productData) {
            updateProduct(productData as Product);
        } else {
            addProduct(productData);
        }
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Products Management</h1>
                <button
                    onClick={handleAddProduct}
                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700 shadow-sm"
                >
                    <PlusIcon className="h-5 w-5" />
                    <span>Add New Product</span>
                </button>
            </div>

            <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <SearchIcon className="h-5 w-5 text-gray-400" />
                </span>
                <input
                    type="text"
                    placeholder="Search products by name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-72 pl-10 pr-4 py-2 border rounded-md bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    aria-label="Search products"
                />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-slate-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Name</th>
                                <th scope="col" className="px-6 py-3">Category</th>
                                <th scope="col" className="px-6 py-3">Barcode</th>
                                <th scope="col" className="px-6 py-3">Price</th>
                                <th scope="col" className="px-6 py-3">Quantity</th>
                                <th scope="col" className="px-6 py-3">Expiry Date</th>
                                <th scope="col" className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                            {filteredProducts.map(product => (
                                <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-slate-600/50">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{product.name}</td>
                                    <td className="px-6 py-4">{product.category}</td>
                                    <td className="px-6 py-4">{product.barcode || 'N/A'}</td>
                                    <td className="px-6 py-4">₹{product.price.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={product.quantity === 0 ? 'text-red-500 font-semibold' : ''}>
                                            {product.quantity}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">{product.expiryDate || 'N/A'}</td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <button onClick={() => handleEditProduct(product)} className="p-2 text-sky-500 hover:text-sky-700"><EditIcon className="h-5 w-5"/></button>
                                        <button onClick={() => deleteProduct(product.id)} className="p-2 text-red-500 hover:text-red-700"><TrashIcon className="h-5 w-5" /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <ProductForm
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveProduct}
                productToEdit={productToEdit}
            />
        </div>
    );
};

export default Products;
