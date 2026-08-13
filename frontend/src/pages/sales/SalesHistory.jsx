import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, Calendar, Eye, RefreshCw, AlertCircle } from 'lucide-react';
import { fetchSalesBillsFromBackend } from '../../services/billService';
import { getAllBills } from '../../services/billService';

const SalesHistory = () => {
    const navigate = useNavigate();
    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [source, setSource] = useState(''); // 'database' or 'local'

    const loadBills = async () => {
        setLoading(true);
        setError(null);

        try {
            // 1. Try fetching from the backend database
            const backendBills = await fetchSalesBillsFromBackend();

            if (backendBills && backendBills.length > 0) {
                // Map backend format to display format
                const mapped = backendBills.map(b => ({
                    id: b.id,
                    billNumber: b.billNumber || b.id,
                    date: b.billDate
                        ? new Date(b.billDate).toLocaleDateString('en-IN')
                        : 'N/A',
                    customer: b.customerName || 'Walk-in',
                    phone: b.customerPhone || '',
                    paymentMode: 'Cash',
                    total: b.netAmount || b.totalAmount || 0,
                    status: 'Saved',
                    source: 'database'
                }));
                setBills(mapped);
                setSource('database');
            } else {
                // 2. Fall back to localStorage if database has nothing
                const localBills = getAllBills().filter(b => b.type === 'sales');
                const mapped = localBills.map(b => ({
                    id: b.id,
                    billNumber: b.billNumber || b.id,
                    date: b.createdAt
                        ? new Date(b.createdAt).toLocaleDateString('en-IN')
                        : 'N/A',
                    customer: b.party?.name || b.customerName || 'Walk-in',
                    phone: b.party?.mobile || b.customerPhone || '',
                    paymentMode: b.paymentMode || 'Cash',
                    total: b.totals?.grandTotal || b.totalAmount || 0,
                    status: b.status || 'Saved',
                    source: 'local'
                }));
                setBills(mapped);
                setSource('local');
            }
        } catch (err) {
            setError('Could not connect to the backend. Showing local records.');
            const localBills = getAllBills().filter(b => b.type === 'sales');
            setBills(localBills.map(b => ({
                id: b.id,
                billNumber: b.billNumber || b.id,
                date: b.createdAt ? new Date(b.createdAt).toLocaleDateString('en-IN') : 'N/A',
                customer: b.party?.name || b.customerName || 'Walk-in',
                phone: b.party?.mobile || '',
                paymentMode: b.paymentMode || 'Cash',
                total: b.totals?.grandTotal || 0,
                status: b.status || 'Saved',
                source: 'local'
            })));
            setSource('local');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBills();
    }, []);

    const filteredBills = bills.filter(b =>
        b.customer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.billNumber?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Sales History</h1>
                    <p className="text-slate-500">
                        {source === 'database'
                            ? '✅ Showing records from the database'
                            : '⚠️ Showing records from local cache'}
                    </p>
                </div>
                <button
                    onClick={loadBills}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-all"
                >
                    <RefreshCw className="w-4 h-4" /> Refresh
                </button>
            </div>

            {error && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <p className="text-sm text-yellow-800 font-medium">{error}</p>
                </div>
            )}

            {/* Controls */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex justify-between items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by customer name or bill number..."
                        className="pl-10 pr-4 py-2 w-full border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="text-sm text-slate-500">
                    Showing <span className="font-bold text-slate-800">{filteredBills.length}</span> invoices
                </div>
            </div>

            {/* Table */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-400">
                        <RefreshCw className="w-12 h-12 mx-auto mb-3 animate-spin text-emerald-400" />
                        <p>Loading sales from database...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Bill No</th>
                                    <th className="px-6 py-4 font-semibold">Date</th>
                                    <th className="px-6 py-4 font-semibold">Customer</th>
                                    <th className="px-6 py-4 font-semibold">Phone</th>
                                    <th className="px-6 py-4 font-semibold">Payment</th>
                                    <th className="px-6 py-4 font-semibold text-right">Total</th>
                                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredBills.length > 0 ? filteredBills.map((bill) => (
                                    <tr key={bill.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-mono text-xs">
                                            <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded font-bold border border-emerald-100">
                                                {bill.billNumber || bill.id}
                                            </span>
                                            {bill.source === 'local' && (
                                                <span className="ml-1 text-[9px] text-yellow-500 font-bold">(local)</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                                {bill.date}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-bold text-slate-800">{bill.customer}</td>
                                        <td className="px-6 py-4 text-slate-500 font-mono text-xs">{bill.phone}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                                bill.paymentMode === 'Cash' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                                bill.paymentMode === 'UPI' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                                                'bg-purple-50 text-purple-700 border border-purple-100'
                                            }`}>
                                                {bill.paymentMode || 'Cash'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-black text-emerald-700 text-right">
                                            ₹{parseFloat(bill.total || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => navigate(`/sales/bill/${bill.id}`)}
                                                className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                                                title="View Invoice"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={7} className="p-12 text-center text-slate-400">
                                            <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                                            <p className="font-medium">No sales records found.</p>
                                            <p className="text-xs mt-1">Make a sale and it will appear here.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SalesHistory;
