import React from "react";
import useSalesStore from "../../store/salesStore";

const PrintInvoice = ({ paymentData, invoiceNumber }) => {
    const { cartItems, calculateTotal } = useSalesStore();
    const finalTotal = calculateTotal();

    const currentDate = new Date().toLocaleDateString("en-IN");
    const currentTime = new Date().toLocaleTimeString("en-IN");

    // Calculate totals
    const subTotal = cartItems.reduce((sum, item) => {
        const billableQty = item.quantity - (item.free || 0);
        return sum + item.rate * billableQty;
    }, 0);

    const totalDiscount = cartItems.reduce((sum, item) => {
        const billableQty = item.quantity - (item.free || 0);
        const base = item.rate * billableQty;
        return sum + (base * (item.discount || 0)) / 100;
    }, 0);

    const totalGST = cartItems.reduce((sum, item) => {
        const billableQty = item.quantity - (item.free || 0);
        const base = item.rate * billableQty;
        const afterDiscount = base - (base * (item.discount || 0)) / 100;
        return sum + (afterDiscount * item.gst) / 100;
    }, 0);

    return (
        <div className="print-area hidden print:block">
            <div className="p-8 font-sans">
                {/* Header */}
                <div className="mb-6 border-b-2 border-gray-800 pb-4 text-center">
                    <h1 className="text-3xl font-bold text-gray-900">GN MEDCARE</h1>
                    <p className="text-sm text-gray-600">
                        Medical & Pharmacy Solutions
                    </p>
                    <p className="text-xs text-gray-500">
                        123 Medical Street, Healthcare City, PIN: 123456
                    </p>
                    <p className="text-xs text-gray-500">
                        Phone: +91 98765 43210 | Email: info@gnmedcare.com
                    </p>
                    <p className="mt-2 text-xs font-semibold">
                        GSTIN: 29XXXXX1234X1ZX | DL No: DL-12345
                    </p>
                </div>

                {/* Invoice Info */}
                <div className="mb-4 flex justify-between text-sm">
                    <div>
                        <p className="font-semibold">
                            Invoice No: <span className="font-normal">{invoiceNumber}</span>
                        </p>
                        <p className="font-semibold">
                            Date: <span className="font-normal">{currentDate}</span>
                        </p>
                        <p className="font-semibold">
                            Time: <span className="font-normal">{currentTime}</span>
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold">
                            Customer:{" "}
                            <span className="font-normal">
                                {paymentData?.customer || "Walk-in"}
                            </span>
                        </p>
                        {paymentData?.phone && (
                            <p className="font-semibold">
                                Phone: <span className="font-normal">{paymentData.phone}</span>
                            </p>
                        )}
                        <p className="font-semibold">
                            Payment Mode:{" "}
                            <span className="font-normal">{paymentData?.mode || "Cash"}</span>
                        </p>
                    </div>
                </div>

                {/* Items Table */}
                <table className="mb-4 w-full border-collapse border border-gray-800 text-sm">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border border-gray-800 px-2 py-2 text-left">#</th>
                            <th className="border border-gray-800 px-2 py-2 text-left">
                                Product Name
                            </th>
                            <th className="border border-gray-800 px-2 py-2 text-left">
                                Batch
                            </th>
                            <th className="border border-gray-800 px-2 py-2 text-center">
                                Qty
                            </th>
                            <th className="border border-gray-800 px-2 py-2 text-center">
                                Free
                            </th>
                            <th className="border border-gray-800 px-2 py-2 text-right">
                                Rate
                            </th>
                            <th className="border border-gray-800 px-2 py-2 text-right">
                                GST%
                            </th>
                            <th className="border border-gray-800 px-2 py-2 text-right">
                                Disc%
                            </th>
                            <th className="border border-gray-800 px-2 py-2 text-right">
                                Total
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map((item, index) => {
                            const billableQty = item.quantity - (item.free || 0);
                            const base = item.rate * billableQty;
                            const discountAmount = (base * (item.discount || 0)) / 100;
                            const afterDiscount = base - discountAmount;
                            const gstAmount = (afterDiscount * item.gst) / 100;
                            const total = afterDiscount + gstAmount;

                            return (
                                <tr key={`${item.id}-${item.batch}`}>
                                    <td className="border border-gray-800 px-2 py-1 text-left">
                                        {index + 1}
                                    </td>
                                    <td className="border border-gray-800 px-2 py-1 text-left">
                                        {item.name}
                                    </td>
                                    <td className="border border-gray-800 px-2 py-1 text-left">
                                        {item.batch}
                                    </td>
                                    <td className="border border-gray-800 px-2 py-1 text-center">
                                        {item.quantity}
                                    </td>
                                    <td className="border border-gray-800 px-2 py-1 text-center">
                                        {item.free || 0}
                                    </td>
                                    <td className="border border-gray-800 px-2 py-1 text-right">
                                        ₹{item.rate.toFixed(2)}
                                    </td>
                                    <td className="border border-gray-800 px-2 py-1 text-right">
                                        {item.gst}%
                                    </td>
                                    <td className="border border-gray-800 px-2 py-1 text-right">
                                        {item.discount || 0}%
                                    </td>
                                    <td className="border border-gray-800 px-2 py-1 text-right font-semibold">
                                        ₹{total.toFixed(2)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                {/* Summary */}
                <div className="mb-4 flex justify-end">
                    <div className="w-64 space-y-1 text-sm">
                        <div className="flex justify-between">
                            <span>Subtotal:</span>
                            <span>₹{subTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-red-600">
                            <span>Discount:</span>
                            <span>-₹{totalDiscount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>GST:</span>
                            <span>₹{totalGST.toFixed(2)}</span>
                        </div>
                        {paymentData?.roundOff !== undefined && (
                            <div className="flex justify-between">
                                <span>Round Off:</span>
                                <span>
                                    {paymentData.roundOff >= 0 ? "+" : ""}₹
                                    {paymentData.roundOff.toFixed(2)}
                                </span>
                            </div>
                        )}
                        <div className="flex justify-between border-t-2 border-gray-800 pt-1 text-lg font-bold">
                            <span>Grand Total:</span>
                            <span>₹{finalTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Split Payment Details */}
                {paymentData?.splitDetails && (
                    <div className="mb-4 border-t border-gray-400 pt-2">
                        <p className="mb-1 text-sm font-semibold">Payment Breakdown:</p>
                        {paymentData.splitDetails.map((split, index) => (
                            <div key={index} className="flex justify-between text-xs">
                                <span>{split.mode}:</span>
                                <span>₹{split.amount.toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Footer */}
                <div className="mt-6 border-t border-gray-400 pt-4 text-center text-xs text-gray-600">
                    <p className="font-semibold">Terms & Conditions:</p>
                    <p>1. Goods once sold cannot be returned or exchanged.</p>
                    <p>2. Please check expiry date before use.</p>
                    <p>3. Keep medicines away from children.</p>
                    <p className="mt-2 font-semibold">Thank you for your business!</p>
                    <p className="mt-1 text-xs italic">
                        This is a computer-generated invoice and does not require a
                        signature.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrintInvoice;
