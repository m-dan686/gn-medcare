import React from 'react';
import SalesChart from '../../components/dashboard/SalesChart';
import RevenueChart from '../../components/dashboard/RevenueChart';
import DataTable from '../../components/tables/DataTable';
import { mockSales } from '../../services/mockData';

const SalesReport = () => {
    const columns = [
        { key: 'date', label: 'Date' },
        { key: 'customer', label: 'Customer' },
        { key: 'paymentMode', label: 'Payment Mode' },
        { key: 'total', label: 'Amount', render: (row) => `₹${row.total}` },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
                <div className="space-x-2">
                    <button className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Export PDF</button>
                    <button className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Export CSV</button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <SalesChart />
                <RevenueChart />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-bold text-gray-800">Recent Transactions</h3>
                <DataTable columns={columns} data={mockSales} />
            </div>
        </div>
    );
};

export default SalesReport;
