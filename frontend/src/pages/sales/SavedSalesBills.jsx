import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBillsByType, deleteBill } from '../../services/billService';
import { Eye, Printer, Send, Trash2, Search, FileText, Calendar, User, IndianRupee } from 'lucide-react';
import ShareInvoiceModal from '../../components/billing/ShareInvoiceModal';

const SavedSalesBills = () => {
    const navigate = useNavigate();
    const [bills, setBills] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBill, setSelectedBill] = useState(null);
    const [showShareModal, setShowShareModal] = useState(false);

    const loadBills = () => {
        const salesBills = getBillsByType("sales");
        // Sort by date descending
        setBills(salesBills.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    };

    useEffect(() => {
        loadBills();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this bill?")) {
            deleteBill(id);
            loadBills();
        }
    };

    const handleShare = (bill) => {
        setSelectedBill(bill);
        setShowShareModal(true);
    };

    const filteredBills = bills.filter(bill =>
        bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bill.party.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bill.party.mobile.includes(searchTerm)
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header Area */}
            <div className="bg-gradient-to-r from-[#0f5f2f] to-[#1e8449] p-7 rounded-2xl shadow-lg text-white flex justify-between items-center border-b-4 border-yellow-400">
                <div className="flex items-center gap-4">
                    <div className="bg-yellow-400 p-3 rounded-xl shadow-inner border border-white/20">
                        <FileText className="w-8 h-8 text-green-900" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black font-heading text-white drop-shadow-md">Saved Sales Bills</h1>
                        <p className="text-white/90 font-medium tracking-wide">Manage and retrieve previously saved invoices</p>
                    </div>
                </div>

                <div className="flex bg-white/10 backdrop-blur-md rounded-xl p-1 border border-white/20">
                    <div className="px-4 py-2 text-center">
                        <p className="text-xs uppercase opacity-70">Total Bills</p>
                        <p className="text-xl font-bold">{bills.length}</p>
                    </div>
                    <div className="w-px bg-white/20 my-2"></div>
                    <div className="px-4 py-2 text-center">
                        <p className="text-xs uppercase opacity-70">Saved Today</p>
                        <p className="text-xl font-bold">
                            {bills.filter(b => new Date(b.createdAt).toDateString() === new Date().toDateString()).length}
                        </p>
                    </div>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search by Bill No, Customer Name or Mobile..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[var(--primary-green)] outline-none transition-all shadow-sm font-medium"
                    />
                </div>
                <button
                    onClick={() => navigate('/sales/new')}
                    className="bg-yellow-400 hover:bg-yellow-500 text-green-900 font-black px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2 whitespace-nowrap uppercase tracking-wider text-xs"
                >
                    + New Sale
                </button>
            </div>

            {/* Table Area */}
            <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Bill No / Date</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Customer Details</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Financials</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredBills.map((bill) => (
                                <tr key={bill.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-mono font-bold text-[var(--primary-green)] text-lg">#{bill.billNumber}</div>
                                        <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(bill.createdAt).toLocaleDateString()} at {new Date(bill.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                                <User className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-700">{bill.party.name}</div>
                                                <div className="text-xs text-slate-500">{bill.party.mobile}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-800 flex items-center gap-1">
                                            <IndianRupee className="w-3.5 h-3.5" />
                                            {bill.totals.grandTotal.toLocaleString()}
                                        </div>
                                        <div className="flex gap-2 mt-1">
                                            <div className="text-[10px] bg-green-50 text-green-600 px-1.5 rounded border border-green-100">P: {bill.totals.paidAmount}</div>
                                            {bill.totals.balanceAmount > 0 && (
                                                <div className="text-[10px] bg-red-50 text-red-600 px-1.5 rounded border border-red-100">B: {bill.totals.balanceAmount}</div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${bill.status === 'Paid' ? 'bg-green-50 text-green-600 border-green-100' :
                                            bill.status === 'Sent' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                                'bg-yellow-50 text-yellow-600 border-yellow-100'
                                            }`}>
                                            {bill.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center items-center gap-2">
                                            <button
                                                onClick={() => navigate(`/sales/bill/${bill.id}`)}
                                                className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-all"
                                                title="View"
                                            >
                                                <Eye className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => navigate(`/sales/bill/${bill.id}?print=true`)}
                                                className="p-2 hover:bg-slate-100 text-slate-600 rounded-lg transition-all"
                                                title="Print"
                                            >
                                                <Printer className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => handleShare(bill)}
                                                className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-all"
                                                title="Send"
                                            >
                                                <Send className="w-5 h-5" />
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
                                        <FileText className="w-16 h-16 mx-auto mb-4 opacity-10" />
                                        <p className="text-xl font-medium">No sales bills found</p>
                                        <p className="text-sm">Try searching with a different term or create a new bill.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ShareInvoiceModal
                isOpen={showShareModal}
                onClose={() => setShowShareModal(false)}
                bill={selectedBill}
                onStatusUpdate={loadBills}
            />
        </div>
    );
};

export default SavedSalesBills;
