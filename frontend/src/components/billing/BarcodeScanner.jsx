import React, { useState, useEffect, useRef } from "react";
import useSalesStore from "../../store/salesStore";
import { Scan, CheckCircle, XCircle } from "lucide-react";

const BarcodeScanner = ({ products = [] }) => {
    const [barcode, setBarcode] = useState("");
    const [scanStatus, setScanStatus] = useState(null); // 'success' | 'error' | null
    const [message, setMessage] = useState("");
    const { addToCart } = useSalesStore();
    const inputRef = useRef(null);
    const timeoutRef = useRef(null);

    // Auto-focus on mount
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    // Clear status after 2 seconds
    useEffect(() => {
        if (scanStatus) {
            timeoutRef.current = setTimeout(() => {
                setScanStatus(null);
                setMessage("");
            }, 2000);
        }
        return () => clearTimeout(timeoutRef.current);
    }, [scanStatus]);

    const handleScan = (scannedCode) => {
        if (!scannedCode) return;

        // Find product by barcode (assuming barcode matches product ID for simulation)
        const product = products.find(
            (p) => p.id.toString() === scannedCode || p.barcode === scannedCode
        );

        if (!product) {
            setScanStatus("error");
            setMessage("Product not found!");
            return;
        }

        // Get earliest expiry batch
        const today = new Date();
        const availableBatches = [...(product.batches || [])]
            .filter((b) => {
                const expiry = new Date(b.expiry);
                return b.qty > 0 && expiry >= today;
            })
            .sort((a, b) => new Date(a.expiry) - new Date(b.expiry));

        const batch = availableBatches[0];

        if (!batch) {
            setScanStatus("error");
            setMessage("No stock available!");
            return;
        }

        // Add to cart
        addToCart(
            {
                id: product.id,
                name: product.name,
                batch: batch.batchNo,
                expiry: batch.expiry,
                availableQty: batch.qty,
                rate: batch.rate,
                mrp: batch.mrp,
                gst: product.gst || 0,
            },
            1,
            0
        );

        setScanStatus("success");
        setMessage(`Added: ${product.name}`);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleScan(barcode);
            setBarcode("");
        }
    };

    return (
        <div className="rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 p-4 shadow-lg">
            <div className="mb-3 flex items-center gap-2">
                <Scan className="h-5 w-5 text-indigo-600" />
                <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-900">
                    Barcode Scanner
                </h3>
            </div>

            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Scan barcode or enter product code..."
                    className="w-full rounded-lg border-2 border-indigo-300 bg-white px-4 py-3 text-sm font-mono focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <Scan className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-400" />
            </div>

            {/* Status Message */}
            {scanStatus && (
                <div
                    className={`mt-3 flex items-center gap-2 rounded-lg p-3 ${scanStatus === "success"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                >
                    {scanStatus === "success" ? (
                        <CheckCircle className="h-5 w-5" />
                    ) : (
                        <XCircle className="h-5 w-5" />
                    )}
                    <span className="text-sm font-medium">{message}</span>
                </div>
            )}

            {/* Instructions */}
            <div className="mt-3 rounded-lg bg-white/50 p-3 text-xs text-indigo-700">
                <p className="font-semibold">Quick Tips:</p>
                <ul className="mt-1 space-y-1 pl-4 list-disc">
                    <li>Scan barcode with scanner device</li>
                    <li>Or manually enter product code + Enter</li>
                    <li>Auto-selects earliest expiry batch</li>
                </ul>
            </div>
        </div>
    );
};

export default BarcodeScanner;
