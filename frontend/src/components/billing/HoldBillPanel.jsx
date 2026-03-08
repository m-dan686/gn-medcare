import React from "react";
import useSalesStore from "../../store/salesStore";
import { Clock, ShoppingCart, Trash2, Eye } from "lucide-react";

const HoldBillPanel = () => {
    const { heldBills, recallHeldBill, cartItems } = useSalesStore();

    const handleRecall = (billId) => {
        if (cartItems.length > 0) {
            const confirm = window.confirm(
                "Current cart has items. Do you want to replace it with the held bill?"
            );
            if (!confirm) return;
        }
        recallHeldBill(billId);
    };

    const calculateBillTotal = (items) => {
        return items.reduce((sum, item) => {
            const billableQty = item.quantity - (item.free || 0);
            const base = item.rate * billableQty;
            const discountAmount = (base * (item.discount || 0)) / 100;
            const afterDiscount = base - discountAmount;
            const gstAmount = (afterDiscount * item.gst) / 100;
            return sum + afterDiscount + gstAmount;
        }, 0);
    };

    if (heldBills.length === 0) {
        return (
            <div className="rounded-lg bg-white p-6 shadow-lg">
                <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
                    <Clock className="h-5 w-5 text-gray-600" />
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
                        Held Bills
                    </h3>
                </div>
                <div className="flex h-32 flex-col items-center justify-center text-gray-400">
                    <ShoppingCart className="mb-2 h-8 w-8 opacity-30" />
                    <p className="text-sm">No held bills</p>
                    <p className="text-xs">Press F7 to hold current bill</p>
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-lg bg-white p-6 shadow-lg">
            <div className="mb-4 flex items-center gap-2 border-b border-gray-200 pb-3">
                <Clock className="h-5 w-5 text-gray-600" />
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
                    Held Bills ({heldBills.length})
                </h3>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
                {heldBills.map((bill) => {
                    const total = calculateBillTotal(bill.items);
                    const itemCount = bill.items.reduce(
                        (sum, item) => sum + item.quantity,
                        0
                    );

                    return (
                        <div
                            key={bill.id}
                            className="group rounded-lg border border-gray-200 p-3 transition-all hover:border-green-500 hover:shadow-md"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-semibold text-gray-500">
                                            #{bill.id.toString().slice(-6)}
                                        </span>
                                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                                            {bill.items.length} items
                                        </span>
                                    </div>
                                    <div className="mt-1 text-lg font-bold text-gray-900">
                                        ₹{total.toFixed(2)}
                                    </div>
                                    <div className="mt-1 text-xs text-gray-500">
                                        Total Qty: {itemCount}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleRecall(bill.id)}
                                        className="rounded-lg bg-green-50 p-2 text-green-600 transition-colors hover:bg-green-100"
                                        title="Recall Bill"
                                    >
                                        <Eye className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Item Preview */}
                            <div className="mt-2 border-t border-gray-100 pt-2">
                                <div className="space-y-1">
                                    {bill.items.slice(0, 3).map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between text-xs text-gray-600"
                                        >
                                            <span className="truncate">{item.name}</span>
                                            <span className="ml-2 font-medium">
                                                {item.quantity} × ₹{item.rate}
                                            </span>
                                        </div>
                                    ))}
                                    {bill.items.length > 3 && (
                                        <div className="text-xs italic text-gray-400">
                                            +{bill.items.length - 3} more items...
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default HoldBillPanel;
