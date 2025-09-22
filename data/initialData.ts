
import type { Product, Sale, Customer } from '../types';

export const initialProducts: Product[] = [
  { id: 'prod1', name: 'Organic Apples', category: 'Fruits', price: 2.5, quantity: 100, expiryDate: '2024-12-31' },
  { id: 'prod2', name: 'Whole Wheat Bread', category: 'Bakery', price: 3.0, quantity: 50, expiryDate: '2024-08-15' },
  { id: 'prod3', name: 'Free-Range Eggs (12-pack)', category: 'Dairy', price: 4.5, quantity: 75, expiryDate: '2024-09-01' },
  { id: 'prod4', name: 'Almond Milk (1L)', category: 'Dairy', price: 3.75, quantity: 60, expiryDate: '2025-01-20' },
  { id: 'prod5', name: 'Chicken Breast (1kg)', category: 'Meat', price: 10.0, quantity: 30, expiryDate: '2024-08-10' },
  { id: 'prod6', name: 'Spinach (250g bag)', category: 'Vegetables', price: 2.0, quantity: 80, expiryDate: '2024-08-12' },
  { id: 'prod7', name: 'Quinoa (500g)', category: 'Grains', price: 5.5, quantity: 40, expiryDate: '2025-06-30' },
  { id: 'prod8', name: 'Dark Chocolate (70%)', category: 'Snacks', price: 3.2, quantity: 120, expiryDate: '2025-03-01' },
];

const mockCustomer: Customer = {
    name: 'John Doe',
    city: 'New York',
    phone: '123-456-7890'
};

export const initialSales: Sale[] = [
    {
        id: 'sale1',
        customer: mockCustomer,
        items: [
            { ...initialProducts[0], cartQuantity: 2 },
            { ...initialProducts[2], cartQuantity: 1 },
        ],
        total: (2.5 * 2) + 4.5,
        date: '2024-07-28T10:30:00Z'
    },
    {
        id: 'sale2',
        customer: { name: 'Jane Smith', city: 'Los Angeles', phone: '987-654-3210' },
        items: [
            { ...initialProducts[4], cartQuantity: 1 },
        ],
        total: 10.0,
        date: '2024-07-29T14:00:00Z'
    }
];
