import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBillById } from '../../services/billService';
import { Printer, ArrowLeft, Package, User, Calendar, IndianRupee, MapPin, Truck } from 'lucide-react';

const ViewPurchaseBill = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [bill, setBill] = useState(null);

    useEffect(() => {
        const data = getBillById(id);
        if (data) setBill(data);
    }, [id]);

    if (!bill) {
        return (
            <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
                <Package className="w-16 h-16 mb-4 opacity-10" />
                <p className="text-xl font-medium">Purchase Bill Not Found</p>
                <button onClick={() => navigate('/purchase/saved')} className="mt-4 text-emerald-600 font-bold flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to History
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            {/* Header / Actions */}
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-emerald-100 print:hidden">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-lg flex items-center gap-2 text-slate-600 font-bold">
                    <ArrowLeft className="w-5 h-5" /> Back
                </button>

                <div className="flex gap-3">
                    <button
                        onClick={() => window.print()}
                        className="px-6 py-2 bg-emerald-700 text-white rounded-lg font-bold flex items-center gap-2 shadow-sm hover:bg-emerald-800 transition-all"
                    >
                        <Printer className="w-4 h-4" /> Print Voutcher
                    </button>
                </div>
            </div>

            {/* Layout */}
            <div className="bg-white rounded-2xl shadow-xl border border-emerald-200 overflow-hidden print:shadow-none print:border-none">
                <div className="bg-emerald-900 p-8 text-white flex justify-between items-start">
                    <div>
                        <h1 className="text-2xl font-black uppercase tracking-widest mb-2">Purchase Entry Voucher</h1>
                        <p className="text-emerald-300 font-bold flex items-center gap-2">
                            <Package className="w-4 h-4" /> GN MedCare Inventory Management
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] uppercase font-black tracking-widest text-emerald-400">Voucher No</p>
                        <p className="text-2xl font-mono font-black">{bill.billNumber}</p>
                    </div>
                </div>

                <div className="p-8">
                    <div className="grid grid-cols-2 gap-10 mb-10 border-b border-emerald-50 pb-10">
                        <div>
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Supplier Details</h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
                                        <Truck className="w-5 h-5" />
                                    </div>
                                    <p className="text-xl font-black text-slate-800">{bill.party.name}</p>
                                </div>
                                {bill.party.address && (
                                    <p className="text-slate-500 font-medium ml-11">{bill.party.address}</p>
                                )}
                            </div>
                        </div>
                        <div className="text-right">
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Entry Timeline</h3>
                            <div className="space-y-2">
                                <p className="text-sm font-bold text-slate-600">Created: <span className="text-slate-900 font-black">{new Date(bill.createdAt).toLocaleString()}</span></p>
                                <p className="text-sm font-bold text-slate-600">Status: <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] uppercase">{bill.status}</span></p>
                            </div>
                        </div>
                    </div>

                    <table className="w-full mb-10">
                        <thead>
                            <tr className="bg-emerald-50 text-emerald-900">
                                <th className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest">Product</th>
                                <th className="px-4 py-3 text-center text-[10px] font-black uppercase tracking-widest">Batch</th>
                                <th className="px-4 py-3 text-center text-[10px] font-black uppercase tracking-widest">Qty</th>
                                <th className="px-4 py-3 text-right text-[10px] font-black uppercase tracking-widest">P.Rate</th>
                                <th className="px-4 py-3 text-right text-[10px] font-black uppercase tracking-widest">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-emerald-50">
                            {bill.items.map((item, idx) => (
                                <tr key={idx}>
                                    <td className="px-4 py-4">
                                        <div className="font-bold text-slate-800 uppercase text-xs">{item.productName}</div>
                                    </td>
                                    <td className="px-4 py-4 text-center font-mono text-xs">{item.batch}</td>
                                    <td className="px-4 py-4 text-center font-black text-emerald-700">{item.quantity}</td>
                                    <td className="px-4 py-4 text-right font-bold text-slate-600">₹{item.rate.toFixed(2)}</td>
                                    <td className="px-4 py-4 text-right font-black text-emerald-900">₹{item.total.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="flex justify-end">
                        <div className="w-full max-w-xs space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                            <div className="flex justify-between items-center text-slate-500">
                                <span className="text-[10px] font-black uppercase tracking-widest">Gross Total</span>
                                <span className="font-bold">₹{bill.totals.subTotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center text-red-500">
                                <span className="text-[10px] font-black uppercase tracking-widest">Discounts</span>
                                <span className="font-bold">₹{bill.totals.discountAmount.toLocaleString()}</span>
                            </div>
                            <div className="h-px bg-slate-200 my-2"></div>
                            <div className="flex justify-between items-center text-emerald-900">
                                <span className="text-xs font-black uppercase tracking-widest">Net Value</span>
                                <span className="text-2xl font-black font-heading tracking-tight flex items-center gap-1">
                                    <IndianRupee className="w-5 h-5" />
                                    {bill.totals.grandTotal.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-emerald-50 p-6 text-center text-emerald-900/40 text-[9px] font-black uppercase tracking-[0.2em]">
                    Internal Inventory Record • GN MedCare
                </div>
            </div>
        </div>
    );
};

export default ViewPurchaseBill;
