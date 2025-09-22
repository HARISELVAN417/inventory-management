import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import StatCard from '../components/dashboard/StatCard';
import RevenueChart from '../components/dashboard/RevenueChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import { ProductsIcon, SalesIcon } from '../components/shared/Icons';

const CashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const StockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
);

const Dashboard: React.FC = () => {
    const { products, sales } = useContext(ProductContext);

    const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);
    const totalSales = sales.length;
    const totalStock = products.reduce((acc, product) => acc + product.quantity, 0);
    const totalProducts = products.length;

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    title="Total Revenue" 
                    value={`₹${totalRevenue.toFixed(2)}`}
                    icon={<CashIcon className="h-6 w-6 text-white" />}
                    color="bg-teal-500"
                />
                <StatCard 
                    title="Total Sales" 
                    value={totalSales}
                    icon={<SalesIcon className="h-6 w-6 text-white" />}
                    color="bg-sky-500"
                />
                <StatCard 
                    title="Total Products" 
                    value={totalProducts}
                    icon={<ProductsIcon className="h-6 w-6 text-white" />}
                    color="bg-amber-500"
                />
                 <StatCard 
                    title="Total Stock" 
                    value={totalStock}
                    icon={<StockIcon className="h-6 w-6 text-white" />}
                    color="bg-violet-500"
                />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
                <div className="xl:col-span-3">
                    <RevenueChart sales={sales} />
                </div>
                <div className="xl:col-span-2">
                    <RecentTransactions sales={sales} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;