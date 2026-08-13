import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { getBillById } from '../../services/billService';
import { Printer, Send, ArrowLeft, Download, ShoppingBag, User, Calendar, IndianRupee, MapPin, Phone } from 'lucide-react';
import ShareInvoiceModal from '../../components/billing/ShareInvoiceModal';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const ViewSalesBill = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [bill, setBill] = useState(null);
    const [showShareModal, setShowShareModal] = useState(false);

    useEffect(() => {
        const data = getBillById(id);
        if (data) {
            setBill(data);
            // Check if auto-print is requested
            if (searchParams.get('print') === 'true') {
                setTimeout(() => window.print(), 500);
            }
        }
    }, [id, searchParams]);

    const handleDownloadPDF = () => {
        if (!bill) return;
        const doc = new jsPDF();
        
        // Header
        doc.setFontSize(22);
        doc.setTextColor(22, 163, 74); // primary green
        doc.text("GN MEDCARE", 14, 20);
        
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text("123 Health Avenue, Pharma City, PIN 600001", 14, 28);
        doc.text("+91 98765 43210", 14, 34);
        
        // Invoice details (Right Aligned)
        doc.setFontSize(12);
        doc.setTextColor(0);
        doc.text("INVOICE", 180, 20, { align: 'right' });
        doc.setFontSize(10);
        doc.text(`Bill No: ${bill.billNumber}`, 180, 28, { align: 'right' });
        doc.text(`Date: ${new Date(bill.createdAt).toLocaleDateString()}`, 180, 34, { align: 'right' });
        
        // Customer Info
        doc.setDrawColor(200);
        doc.line(14, 40, 196, 40);
        
        doc.setFontSize(11);
        doc.setTextColor(0);
        doc.text("Patient / Customer Info:", 14, 50);
        doc.setFontSize(12);
        doc.text(bill.party.name || "Walk-in", 14, 58);
        doc.setFontSize(10);
        doc.setTextColor(100);
        if (bill.party.mobile) doc.text(`Phone: ${bill.party.mobile}`, 14, 64);
        
        // Payment Info
        doc.setFontSize(11);
        doc.setTextColor(0);
        doc.text("Payment Details:", 180, 50, { align: 'right' });
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Mode: ${bill.paymentMode}`, 180, 58, { align: 'right' });
        doc.text(`Status: ${bill.status}`, 180, 64, { align: 'right' });
        
        // Table
        const tableColumn = ["Description", "Batch/Exp", "Qty", "Rate", "Tax%", "Amount"];
        const tableRows = [];
        
        bill.items.forEach(item => {
            const itemData = [
                item.productName,
                `${item.batch}\n${item.expiry}`,
                item.quantity,
                `${item.rate.toFixed(2)}`,
                `${item.taxPercent}%`,
                `${item.total.toFixed(2)}`
            ];
            tableRows.push(itemData);
        });
        
        autoTable(doc, {
            startY: 75,
            head: [tableColumn],
            body: tableRows,
            theme: 'grid',
            headStyles: { fillColor: [22, 163, 74] },
            styles: { fontSize: 9, cellPadding: 3 },
            columnStyles: {
                0: { cellWidth: 50 },
                2: { halign: 'center' },
                3: { halign: 'right' },
                4: { halign: 'right' },
                5: { halign: 'right', fontStyle: 'bold' }
            }
        });
        
        // Totals
        const finalY = doc.lastAutoTable.finalY || 75;
        
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Sub Total:`, 140, finalY + 10);
        doc.setTextColor(0);
        doc.text(`${bill.totals.subTotal.toFixed(2)}`, 180, finalY + 10, { align: 'right' });
        
        doc.setTextColor(100);
        doc.text(`Tax Component (+):`, 140, finalY + 16);
        doc.setTextColor(0);
        doc.text(`${bill.totals.taxAmount.toFixed(2)}`, 180, finalY + 16, { align: 'right' });
        
        doc.setTextColor(100);
        doc.text(`Discount (-):`, 140, finalY + 22);
        doc.setTextColor(0);
        doc.text(`${bill.totals.discountAmount.toFixed(2)}`, 180, finalY + 22, { align: 'right' });
        
        // Grand Total
        doc.setFontSize(12);
        doc.setFont(undefined, 'bold');
        doc.text(`Grand Total:`, 140, finalY + 32);
        doc.text(`${bill.totals.grandTotal.toFixed(2)}`, 180, finalY + 32, { align: 'right' });
        
        // Footer
        doc.setFontSize(9);
        doc.setFont(undefined, 'normal');
        doc.setTextColor(150);
        doc.text("Thank you for your visit!", 105, 280, { align: 'center' });
        doc.text("This is a computer generated invoice and does not require a physical signature.", 105, 285, { align: 'center' });
        
        // Save
        doc.save(`Invoice_${bill.billNumber}.pdf`);
    };

    if (!bill) {
        return (
            <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
                <ShoppingBag className="w-16 h-16 mb-4 opacity-10" />
                <p className="text-xl font-medium">Bill Not Found</p>
                <button onClick={() => navigate('/sales/saved')} className="mt-4 text-[var(--primary-green)] font-bold flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to History
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            {/* Header / Actions */}
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100 print:hidden">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-lg flex items-center gap-2 text-slate-600 font-bold">
                    <ArrowLeft className="w-5 h-5" /> Back
                </button>

                <div className="flex gap-3">
                    <button
                        onClick={() => window.print()}
                        className="px-4 py-2 bg-slate-800 text-white rounded-lg font-bold flex items-center gap-2 shadow-sm hover:bg-slate-900 transition-all"
                    >
                        <Printer className="w-4 h-4" /> Print
                    </button>
                    <button
                        onClick={() => setShowShareModal(true)}
                        className="px-4 py-2 bg-gradient-to-r from-[var(--primary-green)] to-[var(--accent-green)] text-white rounded-lg font-bold flex items-center gap-2 shadow-sm hover:scale-[1.02] transition-all"
                    >
                        <Send className="w-4 h-4" /> Digital Share
                    </button>
                    <button
                        onClick={handleDownloadPDF}
                        className="px-4 py-2 bg-[var(--primary-yellow)] text-[var(--primary-green)] rounded-lg font-bold flex items-center gap-2 shadow-sm hover:scale-[1.02] transition-all"
                    >
                        <Download className="w-4 h-4" /> PDF
                    </button>
                </div>
            </div>

            {/* Invoice Layout */}
            <div className="print-area bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden print:shadow-none print:border-none print:rounded-none">
                {/* Branding Header */}
                <div className="bg-gradient-to-r from-[var(--primary-green)] to-[var(--accent-green)] p-8 text-white flex justify-between items-start print:bg-white print:text-black print:border-b-2 print:border-black">
                    <div>
                        <h1 className="text-4xl font-black font-heading tracking-tight mb-2">GN MEDCARE</h1>
                        <div className="space-y-1 opacity-90 text-sm">
                            <p className="flex items-center gap-2 font-medium">
                                <MapPin className="w-4 h-4 print:hidden" /> 123 Health Avenue, Pharma City, PIN 600001
                            </p>
                            <p className="flex items-center gap-2 font-medium">
                                <Phone className="w-4 h-4 print:hidden" /> +91 98765 43210
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl mb-4 inline-block print:border print:border-black/20 print:bg-white print:text-black">
                            <p className="text-xs uppercase font-bold tracking-widest opacity-80">Invoice Number</p>
                            <p className="text-2xl font-mono font-black">{bill.billNumber}</p>
                        </div>
                        <p className="text-sm font-bold opacity-80 uppercase tracking-widest">
                            {new Date(bill.createdAt).toLocaleDateString('en-IN', { dateStyle: 'full' })}
                        </p>
                    </div>
                </div>

                <div className="p-8">
                    {/* Customer Info */}
                    <div className="grid grid-cols-2 gap-8 mb-10 pb-10 border-b-2 border-slate-50 border-dashed">
                        <div>
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Patient / Customer Info</h3>
                            <div className="space-y-2">
                                <p className="text-xl font-black text-[var(--primary-green)]">{bill.party.name}</p>
                                <p className="text-slate-600 font-bold flex items-center gap-2">
                                    <Phone className="w-4 h-4" /> {bill.party.mobile}
                                </p>
                                {bill.party.address && (
                                    <p className="text-slate-500 font-medium flex items-center gap-2">
                                        <MapPin className="w-4 h-4" /> {bill.party.address}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="text-right">
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Payment Details</h3>
                            <div className="space-y-1">
                                <p className="text-lg font-bold text-slate-700">Mode: <span className="text-[var(--primary-green)]">{bill.paymentMode}</span></p>
                                <p className="text-sm font-bold text-slate-500">Status: <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px]">{bill.status}</span></p>
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <table className="w-full mb-10">
                        <thead>
                            <tr className="bg-slate-50">
                                <th className="px-4 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-widest">Description</th>
                                <th className="px-4 py-3 text-center text-xs font-black text-slate-500 uppercase tracking-widest">Batch/Exp</th>
                                <th className="px-4 py-3 text-center text-xs font-black text-slate-500 uppercase tracking-widest">Qty</th>
                                <th className="px-4 py-3 text-right text-xs font-black text-slate-500 uppercase tracking-widest">Rate</th>
                                <th className="px-4 py-3 text-right text-xs font-black text-slate-500 uppercase tracking-widest">Tax%</th>
                                <th className="px-4 py-3 text-right text-xs font-black text-slate-500 uppercase tracking-widest">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {bill.items.map((item, idx) => (
                                <tr key={idx}>
                                    <td className="px-4 py-4">
                                        <div className="font-black text-slate-800">{item.productName}</div>
                                        <div className="text-[10px] text-slate-400 font-mono">ID: {item.productId}</div>
                                    </td>
                                    <td className="px-4 py-4 text-center">
                                        <div className="font-mono text-sm font-bold text-slate-600">{item.batch}</div>
                                        <div className="text-[10px] text-slate-400">{item.expiry}</div>
                                    </td>
                                    <td className="px-4 py-4 text-center font-bold">{item.quantity}</td>
                                    <td className="px-4 py-4 text-right text-slate-600">₹{item.rate.toFixed(2)}</td>
                                    <td className="px-4 py-4 text-right text-slate-500 text-xs font-bold">{item.taxPercent}%</td>
                                    <td className="px-4 py-4 text-right font-black text-[var(--primary-green)]">₹{item.total.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Totals Section */}
                    <div className="grid grid-cols-2 gap-10">
                        <div>
                            <div className="bg-[var(--soft-yellow-bg)] p-6 rounded-2xl border-2 border-[var(--primary-yellow)] border-dashed">
                                <h3 className="text-xs font-black text-[var(--primary-green)] uppercase tracking-widest mb-2">Important Note</h3>
                                <p className="text-[10px] leading-relaxed text-slate-900 opacity-80 font-medium">
                                    Medicine once sold will not be taken back or exchanged. Please check the expiry date and seal before leaving.
                                </p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-slate-500">
                                <span className="text-xs uppercase font-black tracking-widest">Sub Total</span>
                                <span className="font-bold">₹{bill.totals.subTotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center text-slate-500">
                                <span className="text-xs uppercase font-black tracking-widest">Tax Component (+)</span>
                                <span className="font-bold font-mono text-xs">₹{bill.totals.taxAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center text-red-500">
                                <span className="text-xs uppercase font-black tracking-widest">Discount (-)</span>
                                <span className="font-bold font-mono text-xs">₹{bill.totals.discountAmount.toFixed(2)}</span>
                            </div>
                            <div className="h-0.5 bg-slate-100 my-4"></div>
                            <div className="flex justify-between items-center text-[var(--primary-green)]">
                                <span className="text-sm font-black uppercase tracking-widest">Grand Total</span>
                                <span className="text-3xl font-black font-heading flex items-center gap-1">
                                    <IndianRupee className="w-6 h-6" />
                                    {bill.totals.grandTotal.toLocaleString()}
                                </span>
                            </div>
                            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Amount Paid</span>
                                <span className="text-lg font-black text-slate-800">₹{bill.totals.paidAmount.toLocaleString()}</span>
                            </div>
                            {bill.totals.balanceAmount > 0 && (
                                <div className="flex justify-between items-center bg-red-50 p-3 rounded-xl border border-red-100">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-red-500">Balance Due</span>
                                    <span className="text-lg font-black text-red-600">₹{bill.totals.balanceAmount.toLocaleString()}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Section */}
                <div className="bg-slate-50 p-8 border-t border-slate-100 text-center print:bg-white print:text-black print:mt-12">
                    <div className="hidden print:block mb-24">
                        <div className="signature-box">
                            Authorized Signature
                        </div>
                    </div>
                    <div className="clear-both"></div>
                    <p className="text-sm font-black text-[var(--primary-green)] uppercase tracking-widest mb-1 print:text-black">Thank you for your visit!</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest print:text-black">This is a computer generated invoice and does not require a physical signature.</p>
                </div>
            </div>

            <ShareInvoiceModal
                isOpen={showShareModal}
                onClose={() => setShowShareModal(false)}
                bill={bill}
                onStatusUpdate={(updated) => setBill(updated)}
            />
        </div>
    );
};

export default ViewSalesBill;
