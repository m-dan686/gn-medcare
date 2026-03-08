import React, { useState } from 'react';
import useSalesStore from '../../store/salesStore';
import { Search, FileText, Calendar, Eye, Download } from 'lucide-react';

const SalesHistory = () => {
    const { salesHistory } = useSalesStore();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSales = salesHistory.filter(sale =>
        sale.customer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.id?.toString().includes(searchTerm)
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Sales History</h1>
                    <p className="text-slate-500">View and manage past sales invoices.</p>
                </div>
            </div>

            {/* Controls */}
            <div className="bg-white border border-border rounded-xl shadow-sm p-4 flex justify-between items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search Invoice ID or Customer Name..."
                        className="pl-10 pr-4 py-2 w-full border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="text-sm text-slate-500">
                    Showing <span className="font-bold text-slate-800">{filteredSales.length}</span> invoices
                </div>
            </div>

            {/* Table */}
            <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 border-b border-border">
                            <tr>
                                <th className="px-6 py-4 font-semibold w-32">Invoice ID</th>
                                <th className="px-6 py-4 font-semibold">Date</th>
                                <th className="px-6 py-4 font-semibold">Customer</th>
                                <th className="px-6 py-4 font-semibold">Payment Mode</th>
                                <th className="px-6 py-4 font-semibold text-right">Total Amount</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredSales.length > 0 ? filteredSales.map((sale) => (
                                <tr key={sale.id} className="hover:bg-slate-50 transition-colors group">
                                    <td className="px-6 py-4 font-mono text-slate-600">
                                        <span className="bg-slate-100 px-2 py-1 rounded text-xs text-slate-700">#{sale.id}</span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 flex items-center gap-2">
                                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                        {sale.date}
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-800">{sale.customer}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${sale.paymentMode === 'Cash' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                                sale.paymentMode === 'UPI' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                                                    'bg-purple-50 text-purple-700 border border-purple-100'
                                            }`}>
                                            {sale.paymentMode}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-slate-800 text-right">₹{parseFloat(sale.total).toLocaleString()}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="View Invoice">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Download PDF">
                                                <Download className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-slate-400">
                                        <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                                        <p>No sales records found.</p>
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

export default SalesHistory;
