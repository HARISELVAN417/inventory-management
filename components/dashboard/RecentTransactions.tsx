import React from 'react';
import type { Sale } from '../../types';

interface RecentTransactionsProps {
  sales: Sale[];
}

const RecentTransactions: React.FC<RecentTransactionsProps> = ({ sales }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Transactions</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-slate-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Customer</th>
              <th scope="col" className="px-6 py-3">Date</th>
              <th scope="col" className="px-6 py-3">Items</th>
              <th scope="col" className="px-6 py-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
            {sales.slice(0, 5).map(sale => (
              <tr key={sale.id} className="hover:bg-gray-50 dark:hover:bg-slate-600/50">
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                  {sale.customer.name}
                </td>
                <td className="px-6 py-4">
                  {new Date(sale.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  {sale.items.reduce((acc, item) => acc + item.cartQuantity, 0)}
                </td>
                <td className="px-6 py-4 font-semibold text-right">
                  ₹{sale.total.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactions;