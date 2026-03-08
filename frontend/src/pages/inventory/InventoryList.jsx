import React, { useState } from 'react';
import useProductStore from '../../store/productStore';
import {
    AlertCircle,
    Calendar,
    Search,
    Filter,
    Package,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';

const InventoryList = () => {
    const { products } = useProductStore();
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.batch.toLowerCase().includes(searchTerm.toLowerCase());

        if (!matchesSearch) return false;

        if (filter === 'Low Stock' && p.stock >= 10) return false;
        if (filter === 'Expiring Soon') {
            const expiry = new Date(p.expiry);
            const today = new Date();
            const diffTime = expiry - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            if (diffDays > 90) return false;
        }
        return true;
    });

    const totalStockValue = products.reduce((acc, p) => acc + (p.stock * p.rate), 0);
    const lowStockCount = products.filter(p => p.stock < 10).length;

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--text-dark)] font-heading">Inventory Management</h1>
                    <p className="text-[var(--text-light)]">Real-time stock tracking and batch management.</p>
                </div>
                <div className="flex gap-4">
                    <div className="bg-white p-3 rounded-xl border border-[var(--border-soft)] shadow-sm flex items-center gap-3">
                        <div className="p-2 bg-[var(--light-green-bg)] rounded-lg text-[var(--primary-green)]">
                            <Package className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-[var(--text-light)] font-medium uppercase">Total Value</p>
                            <p className="text-lg font-bold text-[var(--text-dark)]">₹ {totalStockValue.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-[var(--border-soft)] shadow-sm flex items-center gap-3">
                        <div className="p-2 bg-red-50 rounded-lg text-red-600">
                            <AlertCircle className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-[var(--text-light)] font-medium uppercase">Low Stock</p>
                            <p className="text-lg font-bold text-[var(--text-dark)]">{lowStockCount} Items</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="bg-white border border-[var(--border-soft)] rounded-xl shadow-sm p-4 flex flex-col md:flex-row justify-between gap-4">
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {['All', 'Low Stock', 'Expiring Soon'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filter === f
                                ? 'bg-[var(--primary-green)] text-white shadow-md'
                                : 'bg-[var(--light-green-bg)] text-[var(--text-light)] hover:bg-green-100 border border-[var(--border-soft)]'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-[var(--text-light)]" />
                    <input
                        type="text"
                        placeholder="Search product name or batch..."
                        className="pl-10 pr-4 py-2 w-full border border-[var(--border-soft)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-green)] text-[var(--text-dark)]"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white border border-[var(--border-soft)] rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-[var(--text-dark)]">
                        <thead className="bg-[var(--light-green-bg)] text-[var(--text-light)] border-b border-[var(--border-soft)]">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Product Name</th>
                                <th className="px-6 py-4 font-semibold">Packing</th>
                                <th className="px-6 py-4 font-semibold">Batch</th>
                                <th className="px-6 py-4 font-semibold">Expiry</th>
                                <th className="px-6 py-4 font-semibold text-right">MRP</th>
                                <th className="px-6 py-4 font-semibold text-right">Rate</th>
                                <th className="px-6 py-4 font-semibold text-center">Stock</th>
                                <th className="px-6 py-4 font-semibold text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-soft)]">
                            {filteredProducts.length > 0 ? filteredProducts.map((p) => {
                                const isExpiring = new Date(p.expiry) < new Date(new Date().setDate(new Date().getDate() + 90));
                                const isLowStock = p.stock < 10;

                                return (
                                    <tr key={`${p.id}-${p.batch}`} className="hover:bg-[var(--light-green-bg)] transition-colors group">
                                        <td className="px-6 py-4 font-medium text-[var(--text-dark)]">{p.name}</td>
                                        <td className="px-6 py-4 text-[var(--text-light)]">{p.packing}</td>
                                        <td className="px-6 py-4 font-mono text-[var(--text-light)] bg-gray-50 rounded w-fit px-2 py-1 text-xs">{p.batch}</td>
                                        <td className="px-6 py-4">
                                            <div className={`flex items-center gap-2 ${isExpiring ? 'text-red-600 font-bold' : 'text-[var(--text-light)]'}`}>
                                                {isExpiring && <Calendar className="w-4 h-4" />}
                                                {p.expiry}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right text-[var(--text-light)]">₹{p.mrp}</td>
                                        <td className="px-6 py-4 text-right font-medium text-[var(--text-dark)]">₹{p.rate}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${isLowStock ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                                {p.stock}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {p.stock > 0 ? (
                                                <span className="text-[var(--primary-green)] font-medium text-xs flex items-center justify-center gap-1">
                                                    <ArrowUpRight className="w-3 h-3" /> In Stock
                                                </span>
                                            ) : (
                                                <span className="text-red-600 font-medium text-xs flex items-center justify-center gap-1">
                                                    <ArrowDownRight className="w-3 h-3" /> Out of Stock
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            }) : (
                                <tr>
                                    <td colSpan={8} className="p-12 text-center text-[var(--text-light)]">
                                        <Package className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                        <p>No products found matching your criteria.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default InventoryList;
