import React from 'react';
import type { Sale } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface RevenueChartProps {
  sales: Sale[];
}

const RevenueChart: React.FC<RevenueChartProps> = ({ sales }) => {
  const processData = (salesData: Sale[]) => {
    const monthlySales: { [key: string]: number } = {};
    salesData.forEach(sale => {
      const month = new Date(sale.date).toLocaleString('default', { month: 'short', year: '2-digit' });
      if (!monthlySales[month]) {
        monthlySales[month] = 0;
      }
      monthlySales[month] += sale.total;
    });

    return Object.keys(monthlySales).map(month => ({
      name: month,
      revenue: monthlySales[month],
    })).reverse(); // show most recent months first
  };
  
  const data = processData(sales);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Revenue</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{
            top: 5, right: 30, left: 20, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
          <XAxis dataKey="name" tick={{ fill: 'rgb(156 163 175)' }} fontSize={12} />
          <YAxis tick={{ fill: 'rgb(156 163 175)' }} fontSize={12} tickFormatter={(value) => `₹${value}`} />
          <Tooltip 
             cursor={{fill: 'rgba(203, 213, 225, 0.1)'}}
             contentStyle={{ 
                 backgroundColor: 'rgba(30, 41, 59, 0.9)', 
                 borderColor: 'rgb(51, 65, 85)',
                 borderRadius: '0.5rem',
                 color: '#fff'
            }}
          />
          <Legend wrapperStyle={{fontSize: "14px"}} />
          <Bar dataKey="revenue" fill="#0ea5e9" name="Revenue (₹)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;