import React, { useState, useEffect } from 'react';
import type { Product } from '../../types';
import Modal from '../shared/Modal';
import BarcodeScannerModal from '../sales/BarcodeScannerModal';
import { BarcodeIcon } from '../shared/Icons';

interface ProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<Product, 'id'> | Product) => void;
  productToEdit?: Product | null;
}

const ProductForm: React.FC<ProductFormProps> = ({ isOpen, onClose, onSave, productToEdit }) => {
  const [product, setProduct] = useState({
    name: '',
    category: '',
    price: 0,
    quantity: 0,
    barcode: '',
    expiryDate: '',
  });
  const [isScannerOpen, setScannerOpen] = useState(false);

  useEffect(() => {
    if (productToEdit) {
      setProduct({
        name: productToEdit.name,
        category: productToEdit.category,
        price: productToEdit.price,
        quantity: productToEdit.quantity,
        barcode: productToEdit.barcode || '',
        expiryDate: productToEdit.expiryDate || '',
      });
    } else {
      setProduct({ name: '', category: '', price: 0, quantity: 0, barcode: '', expiryDate: '' });
    }
  }, [productToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setProduct(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) || 0 : value }));
  };

  const handleScanSuccess = (decodedText: string) => {
    setScannerOpen(false);
    setProduct(prev => ({ ...prev, barcode: decodedText }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (productToEdit) {
      onSave({ ...product, id: productToEdit.id });
    } else {
      onSave(product);
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={productToEdit ? 'Edit Product' : 'Add New Product'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Product Name</label>
          <input type="text" name="name" value={product.name} onChange={handleChange} required className="mt-1 block w-full input-style" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
          <input type="text" name="category" value={product.category} onChange={handleChange} required className="mt-1 block w-full input-style" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Barcode (Required)</label>
          <div className="flex mt-1">
            <input type="text" name="barcode" value={product.barcode} onChange={handleChange} required className="flex-grow input-style rounded-r-none" placeholder="Scan barcode" />
            <button type="button" onClick={() => setScannerOpen(true)} className="px-3 py-2 bg-slate-600 text-white rounded-r-md hover:bg-slate-700 flex items-center">
              <BarcodeIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price</label>
                <input type="number" name="price" value={product.price} onChange={handleChange} required min="0" step="0.01" className="mt-1 block w-full input-style" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Quantity</label>
                <input type="number" name="quantity" value={product.quantity} onChange={handleChange} required min="0" className="mt-1 block w-full input-style" />
            </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Expiry Date (Optional)</label>
          <input type="date" name="expiryDate" value={product.expiryDate} onChange={handleChange} className="mt-1 block w-full input-style" />
        </div>
        <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-slate-500">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700">Save Product</button>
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
      <BarcodeScannerModal
        isOpen={isScannerOpen}
        onClose={() => setScannerOpen(false)}
        onScanSuccess={handleScanSuccess}
      />
    </Modal>
  );
};

export default ProductForm;
