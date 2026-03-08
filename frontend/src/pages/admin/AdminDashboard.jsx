import React from 'react';

const AdminDashboard = () => {
    // Mock branch data
    const branches = [
        {
            id: 'BR001',
            name: 'GN Medcare - Main Branch',
            address: '123 Medical Street, Healthcare City',
            manager: 'Dr. Rajesh Kumar',
            todaySales: 10000,
            weeklySales: 60000,
            monthlySales: 240000,
            stockValue: 150000,
            customers: 45,
            lowStock: 5,
            expiry: 3,
            status: 'active'
        },
        {
            id: 'BR002',
            name: 'GN Medcare - Anna Nagar',
            address: '456 Anna Nagar, Chennai',
            manager: 'Ms. Priya Sharma',
            todaySales: 8000,
            weeklySales: 50000,
            monthlySales: 200000,
            stockValue: 120000,
            customers: 38,
            lowStock: 2,
            expiry: 1,
            status: 'active'
        },
        {
            id: 'BR003',
            name: 'GN Medcare - Velachery',
            address: '789 Velachery Main Road, Chennai',
            manager: 'Mr. Arun Patel',
            todaySales: 7000,
            weeklySales: 40000,
            monthlySales: 160000,
            stockValue: 100000,
            customers: 32,
            lowStock: 8,
            expiry: 4,
            status: 'active'
        },
    ];

    // Calculate totals
    const totals = branches.reduce((acc, branch) => ({
        todaySales: acc.todaySales + branch.todaySales,
        weeklySales: acc.weeklySales + branch.weeklySales,
        monthlySales: acc.monthlySales + branch.monthlySales,
        stockValue: acc.stockValue + branch.stockValue,
        customers: acc.customers + branch.customers,
        lowStock: acc.lowStock + branch.lowStock,
        expiry: acc.expiry + branch.expiry,
    }), {
        todaySales: 0,
        weeklySales: 0,
        monthlySales: 0,
        stockValue: 0,
        customers: 0,
        lowStock: 0,
        expiry: 0,
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#FFF8E1] to-white p-6 rounded-xl border-2 border-[#F5E6B3] shadow-sm">
                <h1 className="text-3xl font-bold text-[#1B5E20] mb-2">
                    🏢 All Branches Overview
                </h1>
                <p className="text-[#5F6F73]">Consolidated performance metrics across all branches</p>
            </div>

            {/* Consolidated Stats */}
            <div>
                <h2 className="text-xl font-bold text-[#1B5E20] mb-4">Consolidated Statistics</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-6 rounded-xl border-2 border-[#F5E6B3] shadow-sm">
                        <p className="text-sm text-[#5F6F73] font-medium mb-1">Today's Sales</p>
                        <h3 className="text-3xl font-bold text-[#1B5E20]">₹{totals.todaySales.toLocaleString()}</h3>
                    </div>
                    <div className="bg-white p-6 rounded-xl border-2 border-[#F5E6B3] shadow-sm">
                        <p className="text-sm text-[#5F6F73] font-medium mb-1">Weekly Sales</p>
                        <h3 className="text-3xl font-bold text-[#1B5E20]">₹{totals.weeklySales.toLocaleString()}</h3>
                    </div>
                    <div className="bg-white p-6 rounded-xl border-2 border-[#F5E6B3] shadow-sm">
                        <p className="text-sm text-[#5F6F73] font-medium mb-1">Total Stock Value</p>
                        <h3 className="text-3xl font-bold text-[#1B5E20]">₹{totals.stockValue.toLocaleString()}</h3>
                    </div>
                    <div className="bg-white p-6 rounded-xl border-2 border-[#F5E6B3] shadow-sm">
                        <p className="text-sm text-[#5F6F73] font-medium mb-1">Total Customers</p>
                        <h3 className="text-3xl font-bold text-[#1B5E20]">{totals.customers}</h3>
                    </div>
                </div>
            </div>

            {/* Branch Performance Table */}
            <div className="bg-white border-2 border-[#F5E6B3] rounded-xl shadow-md overflow-hidden">
                <div className="bg-[#FFF8E1] p-4 border-b-2 border-[#F5E6B3]">
                    <h2 className="text-xl font-bold text-[#1B5E20]">Branch Performance</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-[#FFF8E1] text-[#1B5E20] border-b-2 border-[#F5E6B3]">
                            <tr>
                                <th className="px-6 py-4 text-left font-bold">Branch</th>
                                <th className="px-6 py-4 text-left font-bold">Manager</th>
                                <th className="px-6 py-4 text-right font-bold">Today Sales</th>
                                <th className="px-6 py-4 text-right font-bold">Weekly Sales</th>
                                <th className="px-6 py-4 text-right font-bold">Monthly Sales</th>
                                <th className="px-6 py-4 text-right font-bold">Stock Value</th>
                                <th className="px-6 py-4 text-center font-bold">Customers</th>
                                <th className="px-6 py-4 text-center font-bold">Alerts</th>
                                <th className="px-6 py-4 text-center font-bold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F5E6B3]">
                            {branches.map((branch) => (
                                <tr key={branch.id} className="hover:bg-[#FFF3C4] transition-colors">
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="font-bold text-[#1B5E20]">🏢 {branch.name}</p>
                                            <p className="text-xs text-[#5F6F73]">{branch.address}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-[#5F6F73]">{branch.manager}</td>
                                    <td className="px-6 py-4 text-right font-bold text-[#1B5E20]">
                                        ₹{branch.todaySales.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-[#1B5E20]">
                                        ₹{branch.weeklySales.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-[#1B5E20]">
                                        ₹{branch.monthlySales.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-[#1B5E20]">
                                        ₹{branch.stockValue.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-center font-bold text-[#1B5E20]">
                                        {branch.customers}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            {branch.lowStock > 0 && (
                                                <span className="bg-[#FBC02D] text-[#1B5E20] px-2 py-1 rounded-full text-xs font-bold">
                                                    📦 {branch.lowStock}
                                                </span>
                                            )}
                                            {branch.expiry > 0 && (
                                                <span className="bg-[#D32F2F] text-white px-2 py-1 rounded-full text-xs font-bold">
                                                    ⚠️ {branch.expiry}
                                                </span>
                                            )}
                                            {branch.lowStock === 0 && branch.expiry === 0 && (
                                                <span className="text-[#43A047] font-bold">✓</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="bg-[#1B5E20] text-white px-3 py-1 rounded-full text-xs font-bold">
                                            {branch.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot className="bg-[#FFF8E1] border-t-2 border-[#F5E6B3]">
                            <tr>
                                <td colSpan="2" className="px-6 py-4 font-bold text-[#1B5E20]">TOTAL</td>
                                <td className="px-6 py-4 text-right font-bold text-[#1B5E20]">
                                    ₹{totals.todaySales.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-right font-bold text-[#1B5E20]">
                                    ₹{totals.weeklySales.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-right font-bold text-[#1B5E20]">
                                    ₹{totals.monthlySales.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-right font-bold text-[#1B5E20]">
                                    ₹{totals.stockValue.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-center font-bold text-[#1B5E20]">
                                    {totals.customers}
                                </td>
                                <td className="px-6 py-4 text-center font-bold text-[#1B5E20]">
                                    {totals.lowStock + totals.expiry}
                                </td>
                                <td className="px-6 py-4"></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>

            {/* Quick Insights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-xl border-2 border-[#F5E6B3] shadow-sm">
                    <h3 className="font-bold text-[#1B5E20] mb-2">📈 Top Performing Branch</h3>
                    <p className="text-2xl font-bold text-[#1B5E20]">Main Branch</p>
                    <p className="text-sm text-[#5F6F73] mt-1">₹60,000 this week</p>
                </div>

                <div className="bg-white p-6 rounded-xl border-2 border-[#F5E6B3] shadow-sm">
                    <h3 className="font-bold text-[#1B5E20] mb-2">⚠️ Total Alerts</h3>
                    <p className="text-2xl font-bold text-[#D32F2F]">{totals.lowStock + totals.expiry}</p>
                    <p className="text-sm text-[#5F6F73] mt-1">
                        {totals.lowStock} low stock, {totals.expiry} expiring soon
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl border-2 border-[#F5E6B3] shadow-sm">
                    <h3 className="font-bold text-[#1B5E20] mb-2">📦 Total Inventory</h3>
                    <p className="text-2xl font-bold text-[#1B5E20]">1,250</p>
                    <p className="text-sm text-[#5F6F73] mt-1">Products across all branches</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
