import React, { useState } from 'react';
import useSalesStore from '../../store/salesStore';
import { CreditCard, Banknote, Smartphone, QrCode } from 'lucide-react';
import Button from '../ui/Button';
import { initiateOnlinePayment } from '../../utils/paymentService';

const PaymentSection = ({ totalAmount }) => {
    const [paymentMode, setPaymentMode] = useState('Cash');
    const { clearCart } = useSalesStore();

    const handlePayment = async () => {
        if (totalAmount <= 0) return;

        if (paymentMode === 'Online') {
            await initiateOnlinePayment(totalAmount);
            alert("Payment Successful (Simulated)");
        } else {
            alert(`Payment of ₹${totalAmount} received via ${paymentMode}`);
        }
        clearCart();
    };

    const modes = [
        { id: 'Cash', icon: Banknote, label: 'Cash' },
        { id: 'UPI', icon: Smartphone, label: 'UPI' },
        { id: 'Card', icon: CreditCard, label: 'Card' },
        { id: 'Online', icon: QrCode, label: 'Online' },
    ];

    return (
        <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Payment Details</h2>

            {/* Summary */}
            <div className="mb-6 space-y-3 border-b border-gray-100 pb-6">
                <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                    <span>Tax</span>
                    <span>₹{(totalAmount * 0.18).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>- ₹0.00</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Grand Total</span>
                    <span>₹{(totalAmount * 1.18).toFixed(2)}</span>
                </div>
            </div>

            {/* Payment Mode */}
            <div className="mb-8 flex-1">
                <label className="mb-3 block text-sm font-medium text-gray-700">Payment Mode</label>
                <div className="grid grid-cols-2 gap-3">
                    {modes.map((mode) => (
                        <button
                            key={mode.id}
                            onClick={() => setPaymentMode(mode.id)}
                            className={`flex flex-col items-center justify-center rounded-lg border p-4 transition-all ${paymentMode === mode.id
                                    ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500'
                                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                                }`}
                        >
                            <mode.icon className="mb-2 h-6 w-6" />
                            <span className="text-sm font-medium">{mode.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            <Button
                size="lg"
                className="w-full"
                onClick={handlePayment}
                disabled={totalAmount <= 0}
            >
                {paymentMode === 'Online' ? 'Proceed to Pay Online' : `Collect ₹${(totalAmount * 1.18).toFixed(2)}`}
            </Button>
        </div>
    );
};

export default PaymentSection;
