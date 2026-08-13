import React, { useState } from 'react';
import { AlertTriangle, Calendar, CheckCircle, Save } from 'lucide-react';

const AIPurchasePreview = ({ data, onConfirm, onCancel }) => {
    const items = data.items || [];
    const extractedTotal = data.grandTotal || 0;
    const calculatedTotal = items.reduce((acc, item) => acc + item.amount, 0);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                    <h3 className="text-green-800 font-bold">AI Extraction Successful</h3>
                    <p className="text-green-700 text-sm">We identified {items.length} items from the uploaded invoice. Please review validation flags before saving.</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-600 font-bold border-b border-border uppercase tracking-wider text-xs">
                            <tr>
                                <th className="px-6 py-4">Product Name</th>
                                <th className="px-6 py-4">Batch Details</th>
                                <th className="px-6 py-4 text-center">Qty</th>
                                <th className="px-6 py-4 text-right">Rate</th>
                                <th className="px-6 py-4 text-right">MRP</th>
                                <th className="px-6 py-4 text-right">Total</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {items.map((item, i) => (
                                <tr key={i} className={`hover:bg-slate-50 transition-colors ${item.flags ? 'bg-orange-50/30' : ''}`}>
                                    <td className="px-6 py-4 font-semibold text-slate-800">{item.name}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-mono text-slate-700">{item.batch}</span>
                                            <span className={`text-xs ${item.flags?.includes('Short Expiry') ? 'text-red-500 font-bold' : 'text-slate-500'}`}>Exp: {item.expiry}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="font-bold text-slate-700">{item.qty}</span>
                                        {item.free > 0 && <span className="text-green-600 text-xs block">+{item.free} Free</span>}
                                    </td>
                                    <td className="px-6 py-4 text-right">₹{item.purRate.toFixed(2)}</td>
                                    <td className="px-6 py-4 text-right">₹{item.mrp.toFixed(2)}</td>
                                    <td className="px-6 py-4 text-right font-bold text-slate-800">₹{item.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        {item.flags ? (
                                            <div className="flex flex-col gap-1">
                                                {item.flags.map((flag, idx) => (
                                                    <span key={idx} className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide
                                                        ${flag === 'Short Expiry' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                                                        {flag === 'Short Expiry' ? <Calendar className="w-3 h-3 mr-1" /> : <AlertTriangle className="w-3 h-3 mr-1" />}
                                                        {flag}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <span className="inline-flex items-center px-2 py-0.5 rounded bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-wide">
                                                <CheckCircle className="w-3 h-3 mr-1" /> Verified
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot className="bg-slate-50 border-t-2 border-border font-bold text-slate-700">
                            <tr>
                                <td colSpan="2" className="px-6 py-4 text-xs uppercase text-slate-400">Items Summation</td>
                                <td className="px-6 py-4 text-center text-primary-600">
                                    {items.reduce((acc, it) => acc + (it.qty || 0), 0)}
                                </td>
                                <td></td>
                                <td></td>
                                <td className="px-6 py-4 text-right text-lg text-primary-700">
                                    ₹ {calculatedTotal.toFixed(2)}
                                </td>
                                <td></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>

            <div className="flex justify-between items-center bg-white p-6 rounded-xl border border-border shadow-soft">
                <button onClick={onCancel} className="text-slate-500 hover:text-slate-800 font-semibold px-6 py-2">
                    Cancel & Re-upload
                </button>
                <div className="flex items-center gap-6">
                    <div className="text-right border-r pr-6">
                        <p className="text-xs text-slate-400 font-bold uppercase">Extracted Total</p>
                        <p className="text-2xl font-bold text-emerald-600">₹ {extractedTotal.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-400 font-bold uppercase">Calculated Total</p>
                        <p className="text-3xl font-bold text-slate-800">₹ {calculatedTotal.toFixed(2)}</p>
                    </div>
                    <button onClick={() => onConfirm(items)} className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary-200 transition-transform active:scale-95 flex items-center gap-2">
                        <Save className="w-5 h-5" /> Confirm & Add to Inventory
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIPurchasePreview;
