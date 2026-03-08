import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBillsByType, deleteBill } from '../../services/billService';
import { Eye, Printer, Trash2, Search, Package, Calendar, Truck, IndianRupee } from 'lucide-react';

const SavedPurchaseBills = () => {
    const navigate = useNavigate();
    const [bills, setBills] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const loadBills = () => {
        const purchaseBills = getBillsByType("purchase");
        setBills(purchaseBills.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    };

    useEffect(() => {
        loadBills();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this purchase entry?")) {
            deleteBill(id);
            loadBills();
        }
    };

    const filteredBills = bills.filter(bill =>
        bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bill.party.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header Area */}
            <div className="bg-gradient-to-r from-[#0f5f2f] to-[#1e8449] p-7 rounded-2xl shadow-lg text-white flex justify-between items-center border-b-4 border-yellow-400">
                <div className="flex items-center gap-4">
                    <div className="bg-yellow-400 p-3 rounded-xl shadow-inner border border-white/20">
                        <Package className="w-8 h-8 text-emerald-900" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black font-heading text-white drop-shadow-md">Saved Purchase Bills</h1>
                        <p className="text-white/90 font-medium tracking-wide">Stock inflow history and supplier invoices</p>
                    </div>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search by Bill No or Supplier Name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-600 outline-none transition-all shadow-sm font-medium"
                    />
                </div>
                <button
                    onClick={() => navigate('/purchase/new')}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2 whitespace-nowrap uppercase tracking-wider text-xs"
                >
                    + New Entry
                </button>
            </div>

            {/* Table Area */}
            <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#FFFDE7] text-emerald-900 border-b border-emerald-100">
                            <tr>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Purchase ID</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Supplier Info</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-right">Invoice Amount</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-emerald-50">
                            {filteredBills.map((bill) => (
                                <tr key={bill.id} className="hover:bg-emerald-50/30 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-mono font-bold text-emerald-900 text-lg">#{bill.billNumber}</div>
                                        <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(bill.createdAt).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                                                <Truck className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-700">{bill.party.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="font-bold text-emerald-900 text-xl flex items-center justify-end gap-1">
                                            <IndianRupee className="w-4 h-4" />
                                            {bill.totals.grandTotal.toLocaleString()}
                                        </div>
                                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{bill.items.length} Items Indexed</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-emerald-200">
                                            {bill.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center items-center gap-2">
                                            <button
                                                onClick={() => navigate(`/purchase/bill/${bill.id}`)}
                                                className="p-2 hover:bg-emerald-50 text-emerald-600 rounded-lg transition-all"
                                                title="View"
                                            >
                                                <Eye className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(bill.id)}
                                                className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredBills.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-20 text-center text-slate-400">
                                        <Package className="w-16 h-16 mx-auto mb-4 opacity-10" />
                                        <p className="text-xl font-medium">No purchase bills found</p>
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

export default SavedPurchaseBills;
