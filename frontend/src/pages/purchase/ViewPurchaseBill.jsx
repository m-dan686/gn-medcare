import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBillById } from '../../services/billService';
import { Printer, ArrowLeft, Package, Calendar, IndianRupee, MapPin, Truck, Download, Share2 } from 'lucide-react';
import ShareInvoiceModal from '../../components/billing/ShareInvoiceModal';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const numberToWords = (num) => {
    const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    
    const inWords = (n) => {
        if (n < 20) return a[n];
        if (n < 100) return b[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + a[n % 10] : '');
        if (n < 1000) return a[Math.floor(n / 100)] + 'Hundred ' + (n % 100 !== 0 ? inWords(n % 100) : '');
        if (n < 100000) return inWords(Math.floor(n / 1000)) + 'Thousand ' + (n % 1000 !== 0 ? inWords(n % 1000) : '');
        return '';
    };
    
    const [main, paise] = num.toString().split('.');
    let res = inWords(parseInt(main)) + 'Rupees ';
    if (paise) res += 'and ' + inWords(parseInt(paise)) + 'Paise ';
    return res + 'Only';
};

const ViewPurchaseBill = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [bill, setBill] = useState(null);
    const [showShareModal, setShowShareModal] = useState(false);

    useEffect(() => {
        const data = getBillById(id);
        if (data) setBill(data);
    }, [id]);

    const handleShare = async () => {
        const shareData = {
            title: `Purchase Voucher: ${bill.billNumber}`,
            text: `Purchase Voucher from ${bill.party.name} for ₹${bill.totals.grandTotal}`,
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(window.location.href);
                alert("Link copied to clipboard!");
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDownloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(22);
        doc.setTextColor(6, 78, 59); // emerald-900
        doc.text("PURCHASE VOUCHER", 14, 20);
        
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Voucher No: ${bill.billNumber}`, 14, 28);
        doc.text(`Date: ${new Date(bill.createdAt).toLocaleString()}`, 14, 34);
        
        doc.setDrawColor(200);
        doc.line(14, 40, 196, 40);

        doc.setFontSize(11);
        doc.setTextColor(0);
        doc.text("Supplier Details:", 14, 50);
        doc.setFontSize(14);
        doc.text(bill.party.name, 14, 58);
        
        const tableColumn = ["Product", "Batch/Exp", "Qty", "Rate", "Total"];
        const tableRows = bill.items.map(item => [
            item.productName,
            `${item.batch}\n${item.expiry}`,
            item.quantity,
            item.rate.toFixed(2),
            item.total.toFixed(2)
        ]);
        
        autoTable(doc, {
            startY: 70,
            head: [tableColumn],
            body: tableRows,
            theme: 'grid',
            headStyles: { fillColor: [6, 78, 59] },
        });

        const finalY = doc.lastAutoTable.finalY + 10;
        doc.setFontSize(12);
        doc.text(`Net Payable: Rs. ${bill.totals.grandTotal.toLocaleString()}`, 140, finalY);
        doc.setFontSize(9);
        doc.text(`In Words: ${numberToWords(bill.totals.grandTotal)}`, 14, finalY + 10);
        
        doc.save(`Purchase_${bill.billNumber}.pdf`);
    };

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

    const totalQty = bill.items.reduce((acc, it) => acc + (it.quantity || 0), 0);

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            {/* Header / Actions */}
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-emerald-100 print:hidden">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-lg flex items-center gap-2 text-slate-600 font-bold">
                    <ArrowLeft className="w-5 h-5" /> Back
                </button>

                <div className="flex gap-3">
                    <button
                        onClick={() => setShowShareModal(true)}
                        className="px-4 py-2 border border-emerald-200 text-emerald-700 rounded-lg font-bold flex items-center gap-2 hover:bg-emerald-50 transition-all"
                    >
                        <Share2 className="w-4 h-4" /> Share
                    </button>
                    <button
                        onClick={handleDownloadPDF}
                        className="px-4 py-2 bg-white border border-emerald-600 text-emerald-700 rounded-lg font-bold flex items-center gap-2 hover:bg-emerald-50 transition-all"
                    >
                        <Download className="w-4 h-4" /> Download PDF
                    </button>
                    <button
                        onClick={() => window.print()}
                        className="px-6 py-2 bg-emerald-700 text-white rounded-lg font-bold flex items-center gap-2 shadow-sm hover:bg-emerald-800 transition-all"
                    >
                        <Printer className="w-4 h-4" /> Print Voutcher
                    </button>
                </div>
            </div>

            {/* Layout */}
            <div className="print-area bg-white rounded-2xl shadow-xl border border-emerald-200 overflow-hidden print:shadow-none print:border-none">
                <div className="bg-emerald-900 p-8 text-white flex justify-between items-start print:bg-white print:text-black print:border-b-2 print:border-black">
                    <div>
                        <h1 className="text-2xl font-black uppercase tracking-widest mb-2">Purchase Entry Voucher</h1>
                        <p className="text-emerald-300 font-bold flex items-center gap-2 text-sm uppercase print:text-black">
                            <Package className="w-4 h-4 print:hidden" /> GN MedCare Inventory Management
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] uppercase font-black tracking-widest text-emerald-400 print:text-black">Voucher No</p>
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
                        <tbody className="divide-y divide-emerald-50 font-medium text-slate-700 text-sm">
                            {bill.items.map((item, idx) => (
                                <tr key={idx} className="hover:bg-emerald-50/10">
                                    <td className="px-4 py-4">
                                        <div className="font-bold text-slate-800 uppercase text-xs">{item.productName}</div>
                                    </td>
                                    <td className="px-4 py-4 text-center">
                                        <div className="font-mono text-xs">{item.batch}</div>
                                        <div className="text-[9px] text-slate-400 uppercase tracking-tighter">Exp: {item.expiry}</div>
                                    </td>
                                    <td className="px-4 py-4 text-center font-bold text-emerald-700">{item.quantity}</td>
                                    <td className="px-4 py-4 text-right font-medium text-slate-600">₹{item.rate.toFixed(2)}</td>
                                    <td className="px-4 py-4 text-right font-bold text-emerald-900">₹{item.total.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="bg-emerald-50/50 border-t-2 border-emerald-100">
                                <td colSpan="2" className="px-4 py-4 text-emerald-800 font-bold uppercase text-[10px] tracking-widest">Aggregate Totals</td>
                                <td className="px-4 py-4 text-center font-black text-emerald-900">{totalQty} Units</td>
                                <td></td>
                                <td className="px-4 py-4 text-right font-black text-emerald-900 text-lg">₹{bill.totals.subTotal.toLocaleString()}</td>
                            </tr>
                        </tfoot>
                    </table>

                    <div className="flex justify-between items-start gap-10">
                        <div className="flex-1">
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                                <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Amount in Words</h4>
                                <p className="text-xs font-bold text-slate-700 italic">
                                    {numberToWords(bill.totals.grandTotal)}
                                </p>
                            </div>
                        </div>
                        <div className="w-full max-w-xs space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-100 rounded-full -mr-12 -mt-12 opacity-20"></div>
                            
                            <div className="flex justify-between items-center text-slate-500 relative z-10">
                                <span className="text-[10px] font-black uppercase tracking-widest">Gross Inventory Val</span>
                                <span className="font-bold">₹{bill.totals.subTotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center text-red-500 relative z-10">
                                <span className="text-[10px] font-black uppercase tracking-widest">Scheme Discounts</span>
                                <span className="font-bold">₹{bill.totals.discountAmount.toLocaleString()}</span>
                            </div>
                            <div className="h-px bg-slate-200 my-2"></div>
                            <div className="flex justify-between items-center text-emerald-900 relative z-10">
                                <span className="text-xs font-black uppercase tracking-widest">Net Payable</span>
                                <span className="text-2xl font-black font-heading tracking-tight flex items-center gap-1">
                                    <IndianRupee className="w-5 h-5 text-emerald-600" />
                                    {bill.totals.grandTotal.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-emerald-50 p-6 text-center text-emerald-900/40 text-[9px] font-black uppercase tracking-[0.2em] border-t border-emerald-100 print:bg-white print:text-black print:mt-10">
                    <div className="hidden print:block mb-20">
                        <div className="signature-box">
                            Authorized Signature
                        </div>
                    </div>
                    <div className="clear-both"></div>
                    Proprietary Inventory Record • GN MedCare Pharma Solutions
                </div>
            </div>

            <ShareInvoiceModal 
                isOpen={showShareModal}
                onClose={() => setShowShareModal(false)}
                bill={bill}
                type="purchase"
            />
        </div>
    );
};

export default ViewPurchaseBill;
