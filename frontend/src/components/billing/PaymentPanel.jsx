import React, { useState } from "react";
import useSalesStore from "../../store/salesStore";
import {
    CreditCard,
    Banknote,
    Smartphone,
    Users,
    DollarSign,
    Calculator,
    ToggleLeft,
    ToggleRight,
} from "lucide-react";

const PaymentPanel = ({ onComplete }) => {
    const { calculateTotal, roundOffEnabled, cartItems } = useSalesStore();
    const [paymentMode, setPaymentMode] = useState("Cash");
    const [splitMode, setSplitMode] = useState(false);
    const [splitPayments, setSplitPayments] = useState([
        { mode: "Cash", amount: 0 },
        { mode: "Card", amount: 0 },
    ]);
    const [customerName, setCustomerName] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");
    const [creditLimit, setCreditLimit] = useState(50000); // Mock credit limit
    const [roundOff, setRoundOff] = useState(true);

    const rawTotal = calculateTotal();
    const finalTotal = roundOff ? Math.round(rawTotal) : rawTotal;
    const roundOffDiff = finalTotal - rawTotal;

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

    const paymentModes = [
        { name: "Cash", icon: Banknote, color: "green" },
        { name: "Card", icon: CreditCard, color: "blue" },
        { name: "UPI", icon: Smartphone, color: "purple" },
        { name: "Credit", icon: Users, color: "orange" },
    ];

    const handleSplitAmountChange = (index, value) => {
        const newSplit = [...splitPayments];
        newSplit[index].amount = parseFloat(value) || 0;
        setSplitPayments(newSplit);
    };

    const handleAddSplitPayment = () => {
        setSplitPayments([...splitPayments, { mode: "Cash", amount: 0 }]);
    };

    const handleRemoveSplitPayment = (index) => {
        setSplitPayments(splitPayments.filter((_, i) => i !== index));
    };

    const splitTotal = splitPayments.reduce((sum, p) => sum + p.amount, 0);
    const splitBalance = finalTotal - splitTotal;

    const handleComplete = () => {
        // Validate credit limit
        if (paymentMode === "Credit" && finalTotal > creditLimit) {
            alert(`Credit limit exceeded! Limit: ₹${creditLimit}`);
            return;
        }

        // Validate split payment
        if (splitMode && Math.abs(splitBalance) > 0.01) {
            alert(`Split payment mismatch! Balance: ₹${splitBalance.toFixed(2)}`);
            return;
        }

        const paymentData = {
            mode: splitMode ? "Split" : paymentMode,
            total: finalTotal,
            customer: customerName || "Walk-in",
            phone: customerPhone,
            splitDetails: splitMode ? splitPayments : null,
            roundOff: roundOffDiff,
        };

        onComplete?.(paymentData);
    };

    return (
        <div className="space-y-4 rounded-lg bg-white p-6 shadow-lg">
            {/* Customer Details */}
            <div className="space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
                    Customer Details
                </h3>
                <input
                    type="text"
                    placeholder="Customer Name (Optional)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                />
                <input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                />
            </div>

            {/* Bill Summary */}
            <div className="space-y-2 border-t border-gray-200 pt-4">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">₹{subTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Discount:</span>
                    <span className="font-medium text-red-600">
                        -₹{totalDiscount.toFixed(2)}
                    </span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">GST:</span>
                    <span className="font-medium">₹{totalGST.toFixed(2)}</span>
                </div>
                {roundOff && (
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Round Off:</span>
                        <span
                            className={`font-medium ${roundOffDiff >= 0 ? "text-green-600" : "text-red-600"
                                }`}
                        >
                            {roundOffDiff >= 0 ? "+" : ""}₹{roundOffDiff.toFixed(2)}
                        </span>
                    </div>
                )}
                <div className="flex items-center justify-between border-t border-gray-200 pt-2">
                    <span className="text-lg font-bold text-gray-900">Grand Total:</span>
                    <span className="text-2xl font-bold text-green-700">
                        ₹{finalTotal.toFixed(2)}
                    </span>
                </div>
            </div>

            {/* Round Off Toggle */}
            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                <div className="flex items-center gap-2">
                    <Calculator className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">Round Off</span>
                </div>
                <button
                    onClick={() => setRoundOff(!roundOff)}
                    className="focus:outline-none"
                >
                    {roundOff ? (
                        <ToggleRight className="h-6 w-6 text-green-600" />
                    ) : (
                        <ToggleLeft className="h-6 w-6 text-gray-400" />
                    )}
                </button>
            </div>

            {/* Split Payment Toggle */}
            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">
                        Split Payment
                    </span>
                </div>
                <button
                    onClick={() => setSplitMode(!splitMode)}
                    className="focus:outline-none"
                >
                    {splitMode ? (
                        <ToggleRight className="h-6 w-6 text-green-600" />
                    ) : (
                        <ToggleLeft className="h-6 w-6 text-gray-400" />
                    )}
                </button>
            </div>

            {/* Payment Mode Selection */}
            {!splitMode ? (
                <div className="space-y-3">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
                        Payment Mode
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                        {paymentModes.map((mode) => {
                            const Icon = mode.icon;
                            const isSelected = paymentMode === mode.name;
                            const colorClasses = {
                                green: "border-green-500 bg-green-50 text-green-700",
                                blue: "border-blue-500 bg-blue-50 text-blue-700",
                                purple: "border-purple-500 bg-purple-50 text-purple-700",
                                orange: "border-orange-500 bg-orange-50 text-orange-700",
                            };

                            return (
                                <button
                                    key={mode.name}
                                    onClick={() => setPaymentMode(mode.name)}
                                    className={`flex items-center gap-2 rounded-lg border-2 p-3 transition-all ${isSelected
                                            ? colorClasses[mode.color]
                                            : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                                        }`}
                                >
                                    <Icon className="h-5 w-5" />
                                    <span className="font-medium">{mode.name}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Credit Limit Warning */}
                    {paymentMode === "Credit" && (
                        <div className="rounded-lg bg-orange-50 p-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-orange-700">Credit Limit:</span>
                                <span className="font-bold text-orange-900">
                                    ₹{creditLimit.toLocaleString()}
                                </span>
                            </div>
                            <div className="mt-1 flex items-center justify-between text-sm">
                                <span className="text-orange-700">Remaining:</span>
                                <span
                                    className={`font-bold ${creditLimit - finalTotal >= 0
                                            ? "text-green-700"
                                            : "text-red-700"
                                        }`}
                                >
                                    ₹{(creditLimit - finalTotal).toLocaleString()}
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                /* Split Payment Mode */
                <div className="space-y-3">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
                        Split Payment
                    </h3>
                    {splitPayments.map((payment, index) => (
                        <div key={index} className="flex gap-2">
                            <select
                                value={payment.mode}
                                onChange={(e) => {
                                    const newSplit = [...splitPayments];
                                    newSplit[index].mode = e.target.value;
                                    setSplitPayments(newSplit);
                                }}
                                className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                            >
                                {paymentModes.map((mode) => (
                                    <option key={mode.name} value={mode.name}>
                                        {mode.name}
                                    </option>
                                ))}
                            </select>
                            <input
                                type="number"
                                placeholder="Amount"
                                value={payment.amount || ""}
                                onChange={(e) => handleSplitAmountChange(index, e.target.value)}
                                className="w-32 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                            />
                            {splitPayments.length > 1 && (
                                <button
                                    onClick={() => handleRemoveSplitPayment(index)}
                                    className="rounded-lg bg-red-50 px-3 text-red-600 hover:bg-red-100"
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        onClick={handleAddSplitPayment}
                        className="w-full rounded-lg border-2 border-dashed border-gray-300 py-2 text-sm font-medium text-gray-600 hover:border-green-500 hover:text-green-600"
                    >
                        + Add Payment Method
                    </button>

                    {/* Split Balance */}
                    <div
                        className={`rounded-lg p-3 ${Math.abs(splitBalance) < 0.01
                                ? "bg-green-50"
                                : "bg-orange-50"
                            }`}
                    >
                        <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-gray-700">Total Paid:</span>
                            <span className="font-bold">₹{splitTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-gray-700">Balance:</span>
                            <span
                                className={`font-bold ${Math.abs(splitBalance) < 0.01
                                        ? "text-green-700"
                                        : "text-orange-700"
                                    }`}
                            >
                                ₹{splitBalance.toFixed(2)}
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* Complete Sale Button */}
            <button
                onClick={handleComplete}
                disabled={cartItems.length === 0}
                className="w-full rounded-lg bg-gradient-to-r from-green-600 to-green-700 py-3 font-bold text-white shadow-lg transition-all hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-500"
            >
                Complete Sale (F2)
            </button>
        </div>
    );
};

export default PaymentPanel;
