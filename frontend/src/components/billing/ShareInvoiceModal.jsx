import React, { useState } from 'react';
import { X, MessageSquare, Smartphone, Send } from 'lucide-react';
import { sendViaWhatsApp, sendViaSMS } from '../../utils/invoiceMessageGenerator';
import { updateBill } from '../../services/billService';

const ShareInvoiceModal = ({ isOpen, onClose, bill, onStatusUpdate }) => {
    const [selectedMethod, setSelectedMethod] = useState('whatsapp');

    if (!isOpen || !bill) return null;

    const handleSend = () => {
        if (selectedMethod === 'whatsapp') {
            sendViaWhatsApp(bill);
        } else {
            sendViaSMS(bill);
        }

        const updatedBill = {
            ...bill,
            status: "Sent",
            shareHistory: [
                ...(bill.shareHistory || []),
                {
                    method: selectedMethod,
                    sentAt: new Date().toISOString(),
                    status: "Initiated"
                }
            ]
        };

        updateBill(updatedBill);
        if (onStatusUpdate) onStatusUpdate(updatedBill);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border-2 border-[var(--primary-green)]">
                {/* Header */}
                <div className="bg-gradient-to-r from-[var(--primary-green)] to-[var(--accent-green)] p-4 flex justify-between items-center text-white">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Share Invoice
                    </h3>
                    <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-all">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div>
                        <p className="text-sm text-slate-500 mb-4 font-medium uppercase tracking-wider">Select Delivery Method</p>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setSelectedMethod('whatsapp')}
                                className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${selectedMethod === 'whatsapp'
                                    ? 'border-green-500 bg-green-50 text-green-700'
                                    : 'border-slate-100 hover:border-green-200 text-slate-500'
                                    }`}
                            >
                                <div className={`p-3 rounded-full ${selectedMethod === 'whatsapp' ? 'bg-green-500 text-white' : 'bg-slate-100'}`}>
                                    <MessageSquare className="w-6 h-6" />
                                </div>
                                <span className="font-bold">WhatsApp</span>
                            </button>

                            <button
                                onClick={() => setSelectedMethod('sms')}
                                className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${selectedMethod === 'sms'
                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                    : 'border-slate-100 hover:border-blue-200 text-slate-500'
                                    }`}
                            >
                                <div className={`p-3 rounded-full ${selectedMethod === 'sms' ? 'bg-blue-500 text-white' : 'bg-slate-100'}`}>
                                    <Smartphone className="w-6 h-6" />
                                </div>
                                <span className="font-bold">SMS</span>
                            </button>
                        </div>
                    </div>

                    {/* Bill Summary Preview */}
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-slate-500 uppercase tracking-wide">Invoice #</span>
                            <span className="text-sm font-bold text-slate-700">{bill.billNumber}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-slate-500 uppercase tracking-wide">Customer</span>
                            <span className="text-sm font-bold text-slate-700">{bill.party.name}</span>
                        </div>
                    </div>

                    <button
                        onClick={handleSend}
                        className="w-full py-4 bg-gradient-to-r from-[var(--primary-green)] to-[var(--accent-green)] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                        <Send className="w-5 h-5" />
                        Send Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ShareInvoiceModal;
