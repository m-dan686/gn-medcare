import React, { useRef, useEffect, useState } from "react";
import useSalesStore from "../../store/salesStore";
import { Trash2, Gift, AlertTriangle, ChevronDown } from "lucide-react";

const BillingTable = () => {
    const { cartItems, updateQuantity, updateFreeQty, updateDiscount, updateBatch, updateRate, updateGst, removeFromCart } = useSalesStore();
    const inputRefs = useRef({});

    // Get expiry status color
    const getExpiryStatus = (expiryDate) => {
        const today = new Date();
        const expiry = new Date(expiryDate);
        const daysToExpiry = Math.floor((expiry - today) / (1000 * 60 * 60 * 24));

        if (daysToExpiry < 0) {
            return { color: "bg-red-100 text-red-800 border-red-300", label: "EXPIRED", days: daysToExpiry };
        } else if (daysToExpiry < 90) {
            return { color: "bg-orange-100 text-orange-800 border-orange-300", label: `${daysToExpiry}d`, days: daysToExpiry };
        } else {
            return { color: "bg-green-100 text-green-800 border-green-300", label: `${daysToExpiry}d`, days: daysToExpiry };
        }
    };

    // Handle Enter key navigation
    const handleKeyDown = (e, rowIndex, field) => {
        if (e.key === "Enter") {
            e.preventDefault();

            // Define navigation order: batch -> qty -> free -> rate -> discount -> gst -> next row batch
            let nextKey;

            if (field === "batch") {
                nextKey = `${rowIndex}-qty`;
            } else if (field === "qty") {
                nextKey = `${rowIndex}-free`;
            } else if (field === "free") {
                nextKey = `${rowIndex}-rate`;
            } else if (field === "rate") {
                nextKey = `${rowIndex}-discount`;
            } else if (field === "discount") {
                nextKey = `${rowIndex}-gst`;
            } else if (field === "gst") {
                // Move to next row's batch, or loop back to first row
                const nextRowIndex = rowIndex + 1;
                if (nextRowIndex < cartItems.length) {
                    nextKey = `${nextRowIndex}-batch`;
                } else {
                    nextKey = `0-batch`; // Loop back to first row
                }
            }

            // Focus next input
            if (nextKey && inputRefs.current[nextKey]) {
                inputRefs.current[nextKey].focus();
                inputRefs.current[nextKey].select?.();
            }
        }

        // F8 to delete row
        if (e.key === "F8") {
            e.preventDefault();
            const item = cartItems[rowIndex];
            if (window.confirm(`Delete ${item.name}?`)) {
                removeFromCart(item.id, item.batch);
            }
        }
    };

    // Calculate row totals
    const calculateRowTotal = (item) => {
        const billableQty = item.quantity - (item.free || 0);
        const subtotal = item.rate * billableQty;
        const discountAmount = (subtotal * (item.discount || 0)) / 100;
        const afterDiscount = subtotal - discountAmount;
        const gstAmount = (afterDiscount * (item.gst || 0)) / 100;
        const total = afterDiscount + gstAmount;
        return total;
    };

    // Auto-focus first input when items are added
    useEffect(() => {
        if (cartItems.length > 0 && inputRefs.current["0-batch"]) {
            setTimeout(() => {
                inputRefs.current["0-batch"]?.focus();
                inputRefs.current["0-batch"]?.select?.();
            }, 100);
        }
    }, [cartItems.length]);

    if (cartItems.length === 0) {
        return (
            <div className="flex h-full items-center justify-center p-8">
                <div className="text-center">
                    <div className="mb-4 text-6xl opacity-20">🛒</div>
                    <p className="text-lg font-semibold text-gray-400">No items in cart</p>
                    <p className="text-sm text-gray-400">Start typing to search products</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full overflow-auto">
            <table className="w-full border-collapse">
                <thead className="sticky top-0 z-10 bg-gradient-to-r from-green-600 to-green-700 text-white">
                    <tr>
                        <th className="border border-green-500 px-2 py-2 text-left text-xs font-semibold">#</th>
                        <th className="border border-green-500 px-3 py-2 text-left text-xs font-semibold">PRODUCT NAME</th>
                        <th className="border border-green-500 px-2 py-2 text-left text-xs font-semibold">BATCH NO</th>
                        <th className="border border-green-500 px-2 py-2 text-left text-xs font-semibold">EXPIRY</th>
                        <th className="border border-green-500 px-2 py-2 text-center text-xs font-semibold">QTY</th>
                        <th className="border border-green-500 px-2 py-2 text-center text-xs font-semibold">FREE</th>
                        <th className="border border-green-500 px-2 py-2 text-right text-xs font-semibold">RATE</th>
                        <th className="border border-green-500 px-2 py-2 text-center text-xs font-semibold">DISC%</th>
                        <th className="border border-green-500 px-2 py-2 text-center text-xs font-semibold">GST%</th>
                        <th className="border border-green-500 px-2 py-2 text-right text-xs font-semibold">TAX AMT</th>
                        <th className="border border-green-500 px-2 py-2 text-right text-xs font-semibold">AMOUNT</th>
                        <th className="border border-green-500 px-2 py-2 text-center text-xs font-semibold">ACTION</th>
                    </tr>
                </thead>
                <tbody>
                    {cartItems.map((item, index) => {
                        const expiryStatus = getExpiryStatus(item.expiry);
                        const billableQty = item.quantity - (item.free || 0);
                        const subtotal = item.rate * billableQty;
                        const discountAmount = (subtotal * (item.discount || 0)) / 100;
                        const afterDiscount = subtotal - discountAmount;
                        const gstAmount = (afterDiscount * (item.gst || 0)) / 100;
                        const rowTotal = calculateRowTotal(item);

                        // Get available batches for this product (if stored)
                        const availableBatches = item.allBatches || [];

                        return (
                            <tr
                                key={`${item.id}-${item.batch}`}
                                className="border-b border-gray-200 transition-colors hover:bg-green-50"
                            >
                                {/* Row Number */}
                                <td className="border border-gray-200 px-2 py-2 text-center text-sm font-semibold text-gray-600">
                                    {index + 1}
                                </td>

                                {/* Product Name */}
                                <td className="border border-gray-200 px-3 py-2">
                                    <div className="font-semibold text-gray-800">{item.name}</div>
                                    <div className="text-xs text-gray-500">{item.manufacturer}</div>
                                    {item.availableQty <= 10 && (
                                        <div className="mt-1 flex items-center gap-1 text-xs text-orange-600">
                                            <AlertTriangle className="h-3 w-3" />
                                            Low Stock: {item.availableQty} left
                                        </div>
                                    )}
                                </td>

                                {/* Batch Selector */}
                                <td className="border border-gray-200 px-2 py-2">
                                    {availableBatches && availableBatches.length > 0 ? (
                                        <select
                                            ref={(el) => (inputRefs.current[`${index}-batch`] = el)}
                                            value={item.batch}
                                            onChange={(e) => {
                                                const selectedBatch = availableBatches.find(b => b.batchNo === e.target.value);
                                                if (selectedBatch) {
                                                    updateBatch(item.id, item.batch, {
                                                        batch: selectedBatch.batchNo,
                                                        expiry: selectedBatch.expiry,
                                                        availableQty: selectedBatch.qty,
                                                        rate: selectedBatch.rate,
                                                        mrp: selectedBatch.mrp,
                                                        allBatches: availableBatches, // Preserve all batches
                                                    });
                                                }
                                            }}
                                            onKeyDown={(e) => handleKeyDown(e, index, "batch")}
                                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm font-semibold focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                                        >
                                            {availableBatches.map((batch) => (
                                                <option key={batch.batchNo} value={batch.batchNo}>
                                                    {batch.batchNo} ({batch.qty} avl)
                                                </option>
                                            ))}
                                        </select>
                                    ) : (
                                        <div
                                            ref={(el) => (inputRefs.current[`${index}-batch`] = el)}
                                            tabIndex={0}
                                            onKeyDown={(e) => handleKeyDown(e, index, "batch")}
                                            className="font-mono text-sm font-semibold text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-200 rounded px-1"
                                        >
                                            {item.batch}
                                        </div>
                                    )}
                                </td>

                                {/* Expiry Date */}
                                <td className="border border-gray-200 px-2 py-2">
                                    <div
                                        className={`inline-block rounded border px-2 py-1 text-xs font-bold ${expiryStatus.color}`}
                                    >
                                        {new Date(item.expiry).toLocaleDateString("en-GB")}
                                    </div>
                                    <div className="mt-1 text-xs text-gray-500">{expiryStatus.label}</div>
                                </td>

                                {/* Quantity Input */}
                                <td className="border border-gray-200 px-2 py-2">
                                    <input
                                        ref={(el) => (inputRefs.current[`${index}-qty`] = el)}
                                        type="number"
                                        min="1"
                                        max={item.availableQty}
                                        value={item.quantity}
                                        onChange={(e) => {
                                            const newQty = parseInt(e.target.value) || 0;
                                            if (newQty <= item.availableQty) {
                                                updateQuantity(item.id, item.batch, newQty);
                                            } else {
                                                alert(`Only ${item.availableQty} available!`);
                                            }
                                        }}
                                        onKeyDown={(e) => handleKeyDown(e, index, "qty")}
                                        className="w-16 rounded border border-gray-300 px-2 py-1 text-center font-semibold focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                                    />
                                </td>

                                {/* Free Quantity Input */}
                                <td className="border border-gray-200 px-2 py-2">
                                    <div className="flex items-center justify-center gap-1">
                                        <input
                                            ref={(el) => (inputRefs.current[`${index}-free`] = el)}
                                            type="number"
                                            min="0"
                                            max={item.quantity}
                                            value={item.free || 0}
                                            onChange={(e) => {
                                                const newFree = parseInt(e.target.value) || 0;
                                                if (newFree <= item.quantity) {
                                                    updateFreeQty(item.id, item.batch, newFree);
                                                }
                                            }}
                                            onKeyDown={(e) => handleKeyDown(e, index, "free")}
                                            className="w-16 rounded border border-gray-300 px-2 py-1 text-center font-semibold focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                                        />
                                        {item.free > 0 && <Gift className="h-4 w-4 text-green-600" />}
                                    </div>
                                </td>

                                {/* Rate Input */}
                                <td className="border border-gray-200 px-2 py-2">
                                    <input
                                        ref={(el) => (inputRefs.current[`${index}-rate`] = el)}
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={item.rate}
                                        onChange={(e) => {
                                            const newRate = parseFloat(e.target.value) || 0;
                                            updateRate(item.id, item.batch, newRate);
                                        }}
                                        onKeyDown={(e) => handleKeyDown(e, index, "rate")}
                                        className="w-20 rounded border border-gray-300 px-2 py-1 text-right font-mono font-semibold focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                                    />
                                    <div className="text-xs text-gray-500">MRP: ₹{item.mrp}</div>
                                </td>

                                {/* Discount Input */}
                                <td className="border border-gray-200 px-2 py-2">
                                    <input
                                        ref={(el) => (inputRefs.current[`${index}-discount`] = el)}
                                        type="number"
                                        min="0"
                                        max="100"
                                        step="0.1"
                                        value={item.discount || 0}
                                        onChange={(e) => {
                                            const newDiscount = parseFloat(e.target.value) || 0;
                                            if (newDiscount <= 100) {
                                                updateDiscount(item.id, item.batch, newDiscount);
                                            }
                                        }}
                                        onKeyDown={(e) => handleKeyDown(e, index, "discount")}
                                        className="w-16 rounded border border-gray-300 px-2 py-1 text-center font-semibold focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                                    />
                                </td>

                                {/* GST Input */}
                                <td className="border border-gray-200 px-2 py-2">
                                    <input
                                        ref={(el) => (inputRefs.current[`${index}-gst`] = el)}
                                        type="number"
                                        min="0"
                                        max="100"
                                        step="0.1"
                                        value={item.gst || 0}
                                        onChange={(e) => {
                                            const newGst = parseFloat(e.target.value) || 0;
                                            if (newGst <= 100) {
                                                updateGst(item.id, item.batch, newGst);
                                            }
                                        }}
                                        onKeyDown={(e) => handleKeyDown(e, index, "gst")}
                                        className="w-16 rounded border border-gray-300 px-2 py-1 text-center font-semibold focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                                    />
                                </td>

                                {/* Tax Amount */}
                                <td className="border border-gray-200 px-2 py-2 text-right">
                                    <div className="font-mono font-semibold text-gray-800">₹{gstAmount.toFixed(2)}</div>
                                </td>

                                {/* Row Total */}
                                <td className="border border-gray-200 px-2 py-2 text-right">
                                    <div className="font-mono text-base font-bold text-green-700">
                                        ₹{rowTotal.toFixed(2)}
                                    </div>
                                    {item.free > 0 && (
                                        <div className="text-xs text-gray-500">
                                            Billable: {billableQty}
                                        </div>
                                    )}
                                </td>

                                {/* Actions */}
                                <td className="border border-gray-200 px-2 py-2 text-center">
                                    <button
                                        onClick={() => {
                                            if (window.confirm(`Delete ${item.name}?`)) {
                                                removeFromCart(item.id, item.batch);
                                            }
                                        }}
                                        className="rounded p-1 text-red-600 transition-colors hover:bg-red-100"
                                        title="Delete (F8)"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default BillingTable;
