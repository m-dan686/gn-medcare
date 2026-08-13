import React, { useState, useEffect, useRef } from "react";
import useSalesStore from "../../store/salesStore";
import useProductStore from "../../store/productStore";
import { saveBill } from "../../services/billService";
import { useNavigate } from "react-router-dom";
import { demoSalesBills } from "../../data/demoBills";
import ProductSearch from "../../components/billing/ProductSearch";
import BillingTable from "../../components/billing/BillingTable";
import PaymentPanel from "../../components/billing/PaymentPanel";
import PrintInvoice from "../../components/billing/PrintInvoice";
import HoldBillPanel from "../../components/billing/HoldBillPanel";
import BarcodeScanner from "../../components/billing/BarcodeScanner";
import {
    ShoppingCart,
    Printer,
    Save,
    Clock,
    Settings,
    Zap,
    TrendingUp,
    Package,
} from "lucide-react";

// Mock Products Data
const MOCK_PRODUCTS = [
    {
        id: 1,
        name: "PARACETAMOL 500MG",
        manufacturer: "GSK",
        gst: 12,
        barcode: "8901234567890",
        batches: [
            {
                batchNo: "B001",
                expiry: "2026-12-31",
                qty: 100,
                mrp: 45.0,
                rate: 38.0,
                gst: 12,
            },
            {
                batchNo: "B002",
                expiry: "2025-06-30",
                qty: 50,
                mrp: 45.0,
                rate: 36.0,
                gst: 12,
            },
        ],
    },
    {
        id: 2,
        name: "AZITHROMYCIN 500MG",
        manufacturer: "Cipla",
        gst: 12,
        barcode: "8901234567891",
        batches: [
            {
                batchNo: "AZ123",
                expiry: "2026-08-15",
                qty: 80,
                mrp: 120.0,
                rate: 95.0,
                gst: 12,
            },
        ],
    },
    {
        id: 3,
        name: "AMOXICILLIN 250MG",
        manufacturer: "Sun Pharma",
        gst: 12,
        barcode: "8901234567892",
        batches: [
            {
                batchNo: "AMX456",
                expiry: "2027-03-20",
                qty: 200,
                mrp: 85.0,
                rate: 68.0,
                gst: 12,
            },
        ],
    },
    {
        id: 4,
        name: "CETIRIZINE 10MG",
        manufacturer: "Dr Reddy",
        gst: 12,
        barcode: "8901234567893",
        batches: [
            {
                batchNo: "CET789",
                expiry: "2025-04-10",
                qty: 5,
                mrp: 32.0,
                rate: 25.0,
                gst: 12,
            },
        ],
    },
    {
        id: 5,
        name: "OMEPRAZOLE 20MG",
        manufacturer: "Lupin",
        gst: 12,
        barcode: "8901234567894",
        batches: [
            {
                batchNo: "OME321",
                expiry: "2024-11-30",
                qty: 120,
                mrp: 95.0,
                rate: 75.0,
                gst: 12,
            },
        ],
    },
    {
        id: 6,
        name: "METFORMIN 500MG",
        manufacturer: "Sun Pharma",
        gst: 12,
        barcode: "8901234567895",
        batches: [
            {
                batchNo: "MET555",
                expiry: "2026-05-15",
                qty: 150,
                mrp: 55.0,
                rate: 42.0,
                gst: 12,
            },
        ],
    },
];

const SalesBilling = () => {
    const navigate = useNavigate();
    const {
        cartItems,
        clearCart,
        holdBill,
        completeSale,
        calculateTotal,
        customer,
        setCustomer,
        paymentMode,
        setPaymentMode
    } = useSalesStore();

    const { products, deductStock } = useProductStore();

    // Group products for search component (which expects nested batches)
    const groupedProducts = React.useMemo(() => {
        const grouped = {};
        products.forEach(p => {
            if (!grouped[p.name]) {
                grouped[p.name] = {
                    id: p.name, 
                    name: p.name,
                    manufacturer: p.mfr || "Unknown",
                    gst: p.gst || 12,
                    batches: []
                };
            }
            grouped[p.name].batches.push({
                batchNo: p.batch,
                expiry: p.expiry,
                qty: p.stock,
                mrp: p.mrp,
                rate: p.rate,
                gst: p.gst || 12
            });
        });
        return Object.values(grouped);
    }, [products]);

    // Generate new bill number based on financial year
    const generateBillNo = () => {
        const today = new Date();
        const currentMonth = today.getMonth() + 1; // 1-12
        const currentYear = today.getFullYear();

        // Financial year starts from April (month 4)
        const financialYear = currentMonth >= 4 ? currentYear : currentYear - 1;

        // Get stored counter for this financial year
        const storageKey = `salesBillCounter_${financialYear}`;
        let counter = parseInt(localStorage.getItem(storageKey) || '0', 10);
        counter += 1;
        localStorage.setItem(storageKey, counter.toString());

        // Format: SA-YYYY-00001
        return `SA-${financialYear}-${counter.toString().padStart(5, '0')}`;
    };

    const [billNo, setBillNo] = useState(generateBillNo());
    const [billDate] = useState(new Date().toISOString().split("T")[0]);
    const [showSettings, setShowSettings] = useState(false);
    const [showPrintPreview, setShowPrintPreview] = useState(false);
    const [paymentData, setPaymentData] = useState(null);
    const [filteredDemoBills, setFilteredDemoBills] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Suggestion logic for Bill No
    useEffect(() => {
        if (!billNo || billNo.length < 3 || !showSuggestions) {
            setFilteredDemoBills([]);
            return;
        }

        const filtered = demoSalesBills.filter(b =>
            b.billNo.toLowerCase().includes(billNo.toLowerCase())
        );
        setFilteredDemoBills(filtered);
    }, [billNo, showSuggestions]);

    const handleSelectDemoBill = (bill) => {
        setBillNo(bill.billNo);
        setCustomer({ name: bill.customer, phone: bill.mobile });
        setFilteredDemoBills([]);
        setShowSuggestions(false);
    };

    // Global Keyboard Shortcuts
    useEffect(() => {
        const handleGlobalKeys = (e) => {
            // F2 - Complete Sale
            if (e.key === "F2") {
                e.preventDefault();
                if (cartItems.length > 0) {
                    handleCompleteSale();
                }
            }

            // F3 - Focus Search
            if (e.key === "F3") {
                e.preventDefault();
                document.querySelector('input[placeholder*="Search medicine"]')?.focus();
            }

            // F7 - Hold Bill
            if (e.key === "F7") {
                e.preventDefault();
                if (cartItems.length > 0) {
                    holdBill();
                    alert("📋 Bill held successfully!");
                }
            }

            // Ctrl+P - Print
            if (e.ctrlKey && e.key === "p") {
                e.preventDefault();
                if (cartItems.length > 0) {
                    window.print();
                }
            }

            // ESC - Clear Cart (with confirmation)
            if (e.key === "Escape" && !showSettings) {
                e.preventDefault();
                if (cartItems.length > 0) {
                    if (window.confirm("Clear entire cart?")) {
                        clearCart();
                    }
                }
            }
        };

        window.addEventListener("keydown", handleGlobalKeys);
        return () => window.removeEventListener("keydown", handleGlobalKeys);
    }, [cartItems, showSettings, holdBill, clearCart]);

    const [isSaving, setIsSaving] = React.useState(false);

    const handleCompleteSale = async (paymentInfo) => {
        if (cartItems.length === 0) {
            alert("⚠️ Cart is empty!");
            return;
        }

        if (!customer.name || !customer.phone) {
            alert("⚠️ Please enter customer name and phone!");
            return;
        }

        const totals = {
            subTotal: cartItems.reduce((acc, item) => acc + (item.rate * (item.quantity - (item.free || 0))), 0),
            taxAmount: cartItems.reduce((acc, item) => {
                const base = item.rate * (item.quantity - (item.free || 0));
                return acc + (base * (item.gst || 0) / 100);
            }, 0),
            discountAmount: cartItems.reduce((acc, item) => {
                const base = item.rate * (item.quantity - (item.free || 0));
                return acc + (base * (item.discount || 0) / 100);
            }, 0),
            grandTotal: calculateTotal(),
            paidAmount: calculateTotal(), // Default to full paid for now
            balanceAmount: 0
        };

        const billData = {
            billNumber: billNo,
            type: "sales",
            branchId: "BR001",
            party: {
                name: customer.name,
                mobile: customer.phone,
                address: ""
            },
            items: cartItems.map(item => ({
                productId: item.id.toString(),
                productName: item.name,
                batch: item.batch,
                expiry: item.expiry,
                quantity: item.quantity,
                rate: item.rate,
                discountPercent: item.discount || 0,
                taxPercent: item.gst || 0,
                total: (item.rate * (item.quantity - (item.free || 0))) +
                    (item.rate * (item.quantity - (item.free || 0)) * (item.gst || 0) / 100) -
                    (item.rate * (item.quantity - (item.free || 0)) * (item.discount || 0) / 100)
            })),
            totals,
            paymentMode: paymentInfo?.mode || paymentMode || "Cash",
            status: "Saved",
            shareHistory: []
        };

        try {
            setIsSaving(true);
            const savedBill = await saveBill(billData);
            deductStock(cartItems);
            completeSale();
            setCustomer({ name: "", phone: "" });
            alert("✅ Sale completed and bill saved to database!");
            navigate(`/sales/bill/${savedBill.id}`);
        } catch (err) {
            console.error("Failed to save bill:", err);
            alert("❌ Error saving bill: " + err.message);
        } finally {
            setIsSaving(false);
        }
    };

    const total = calculateTotal();

    return (
        <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Main Content Area */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 text-white shadow-lg">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-400 shadow-lg">
                                <ShoppingCart className="h-7 w-7 text-green-900" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold">Sales Billing Terminal</h1>
                                <p className="text-sm text-green-100">
                                    GN Medcare Pharmacy ERP
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="rounded-lg bg-green-800/50 px-4 py-2 relative">
                                <div className="text-xs text-green-200">Bill No</div>
                                <input
                                    type="text"
                                    value={billNo}
                                    onChange={(e) => {
                                        setBillNo(e.target.value);
                                        setShowSuggestions(true);
                                    }}
                                    onFocus={() => setShowSuggestions(true)}
                                    className="bg-transparent border-none outline-none font-bold text-white w-32"
                                />
                                {filteredDemoBills.length > 0 && showSuggestions && (
                                    <div className="suggestion-box w-64 text-slate-800 font-sans">
                                        {filteredDemoBills.map((bill, idx) => (
                                            <div
                                                key={idx}
                                                className="suggestion-item"
                                                onClick={() => handleSelectDemoBill(bill)}
                                            >
                                                <span className="bill-no">{bill.billNo}</span>
                                                <span className="party-name">{bill.customer}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="rounded-lg bg-green-800/50 px-4 py-2">
                                <div className="text-xs text-green-200">Date</div>
                                <div className="font-semibold">{billDate}</div>
                            </div>
                            <button
                                onClick={() => setShowSettings(!showSettings)}
                                className="rounded-lg p-2 transition-colors hover:bg-green-800/50"
                                title="Settings (F3)"
                            >
                                <Settings className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Grid Layout */}
                <div className="flex flex-1 gap-4 overflow-hidden p-4">
                    {/* Left Column - Billing Table */}
                    <div className="flex flex-1 flex-col gap-4 overflow-hidden">
                        {/* Customer Info & Product Search */}
                        <div className="rounded-lg bg-white p-4 shadow-lg flex flex-col gap-4">
                            <div className="grid grid-cols-3 gap-4 border-b border-dashed border-gray-100 pb-4">
                                <div>
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1 block">Customer Name</label>
                                    <input
                                        type="text"
                                        value={customer.name}
                                        onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                                        className="w-full border-b-2 border-slate-100 focus:border-[var(--primary-green)] outline-none py-1 font-bold text-slate-700"
                                        placeholder="ENTER NAME"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1 block">Phone Number</label>
                                    <input
                                        type="text"
                                        value={customer.phone}
                                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                                        className="w-full border-b-2 border-slate-100 focus:border-[var(--primary-green)] outline-none py-1 font-bold font-mono text-slate-700"
                                        placeholder="9XXXXXXXXX"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1 block">Payment Mode</label>
                                    <select
                                        value={paymentMode}
                                        onChange={(e) => setPaymentMode(e.target.value)}
                                        className="w-full border-b-2 border-slate-100 focus:border-[var(--primary-green)] outline-none py-1 font-bold text-slate-700 bg-transparent"
                                    >
                                        <option value="Cash">Cash</option>
                                        <option value="UPI">UPI / PhonePe</option>
                                        <option value="Card">Credit/Debit Card</option>
                                        <option value="Credit">Credit (Khata)</option>
                                    </select>
                                </div>
                            </div>
                            <ProductSearch products={groupedProducts} />
                        </div>

                        {/* Billing Table */}
                        <div className="flex-1 overflow-hidden rounded-lg bg-white shadow-lg">
                            <div className="flex h-full flex-col">
                                <div className="border-b border-gray-200 px-4 py-3">
                                    <div className="flex items-center justify-between">
                                        <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800">
                                            <Package className="h-5 w-5 text-green-600" />
                                            Cart Items ({cartItems.length})
                                        </h2>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => holdBill()}
                                                disabled={cartItems.length === 0}
                                                className="flex items-center gap-2 rounded-lg bg-blue-500 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600 disabled:bg-gray-300"
                                                title="Hold Bill (F7)"
                                            >
                                                <Clock className="h-4 w-4" />
                                                Hold (F7)
                                            </button>
                                            <button
                                                onClick={() => clearCart()}
                                                disabled={cartItems.length === 0}
                                                className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-red-600 disabled:bg-gray-300"
                                            >
                                                Clear
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 overflow-auto">
                                    <BillingTable />
                                </div>
                            </div>
                        </div>

                        {/* Footer Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-4 text-white shadow-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-xs font-semibold uppercase opacity-80">
                                            Items
                                        </div>
                                        <div className="text-2xl font-bold">{cartItems.length}</div>
                                    </div>
                                    <Package className="h-8 w-8 opacity-50" />
                                </div>
                            </div>
                            <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-4 text-white shadow-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-xs font-semibold uppercase opacity-80">
                                            Total Qty
                                        </div>
                                        <div className="text-2xl font-bold">
                                            {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                                        </div>
                                    </div>
                                    <TrendingUp className="h-8 w-8 opacity-50" />
                                </div>
                            </div>
                            <div className="rounded-lg bg-gradient-to-br from-green-500 to-green-600 p-4 text-white shadow-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-xs font-semibold uppercase opacity-80">
                                            Grand Total
                                        </div>
                                        <div className="text-2xl font-bold">₹{total.toFixed(2)}</div>
                                    </div>
                                    <Zap className="h-8 w-8 opacity-50" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Payment & Tools */}
                    <div className="flex w-96 flex-col gap-4 overflow-auto">
                        {/* Barcode Scanner */}
                        <BarcodeScanner products={groupedProducts} />

                        {/* Payment Panel */}
                        <PaymentPanel onComplete={handleCompleteSale} />

                        {/* Held Bills */}
                        <HoldBillPanel />

                        {/* Quick Actions */}
                        <div className="rounded-lg bg-white p-4 shadow-lg">
                            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-600">
                                Quick Actions
                            </h3>
                            <div className="space-y-2">
                                <button
                                    onClick={() => window.print()}
                                    disabled={cartItems.length === 0}
                                    className="flex w-full items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200 disabled:opacity-50"
                                >
                                    <Printer className="h-4 w-4" />
                                    Print Invoice (Ctrl+P)
                                </button>
                                <button
                                    onClick={handleCompleteSale}
                                    disabled={cartItems.length === 0}
                                    className="flex w-full items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-50"
                                >
                                    <Save className="h-4 w-4" />
                                    Complete Sale (F2)
                                </button>
                            </div>
                        </div>

                        {/* Keyboard Shortcuts */}
                        <div className="rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 p-4 text-white shadow-lg">
                            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                                Keyboard Shortcuts
                            </h3>
                            <div className="space-y-2 text-xs">
                                {[
                                    { key: "F2", label: "Complete Sale" },
                                    { key: "F3", label: "Focus Search" },
                                    { key: "F7", label: "Hold Bill" },
                                    { key: "Enter", label: "Next Field" },
                                    { key: "Ctrl+P", label: "Print" },
                                    { key: "ESC", label: "Clear Cart" },
                                ].map((shortcut, i) => (
                                    <div key={i} className="flex justify-between">
                                        <span className="font-mono font-bold text-yellow-400">
                                            {shortcut.key}
                                        </span>
                                        <span className="text-gray-300">{shortcut.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Print Invoice (Hidden) */}
            <PrintInvoice paymentData={paymentData} invoiceNumber={billNo} />
        </div>
    );
};

export default SalesBilling;
