import React, { useState, useRef, useEffect } from "react";
import useSalesStore from "../../store/salesStore";
import { Search, Package, Calendar, Hash } from "lucide-react";

const ProductSearch = ({ products = [] }) => {
    const [query, setQuery] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const { addToCart } = useSalesStore();
    const inputRef = useRef(null);
    const dropdownRef = useRef(null);

    // Filter products based on query
    const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.id.toString().includes(query)
    );

    // Handle product selection with auto-batch logic
    const handleSelect = (product) => {
        // Get all available batches (qty > 0, not expired)
        const today = new Date();
        const availableBatches = [...(product.batches || [])]
            .filter((b) => {
                const expiry = new Date(b.expiry);
                return b.qty > 0 && expiry >= today;
            })
            .sort((a, b) => new Date(a.expiry) - new Date(b.expiry)); // Earliest expiry first

        const batch = availableBatches[0];

        if (!batch) {
            alert(`No available stock for ${product.name}`);
            return;
        }

        // Add to cart with earliest expiry batch
        addToCart(
            {
                id: product.id,
                name: product.name,
                manufacturer: product.manufacturer,
                batch: batch.batchNo,
                expiry: batch.expiry,
                availableQty: batch.qty,
                rate: batch.rate,
                mrp: batch.mrp,
                gst: product.gst || batch.gst || 12,
                allBatches: availableBatches, // Pass all batches for selector
            },
            1,
            0
        );

        // Reset search
        setQuery("");
        setShowDropdown(false);
        setSelectedIndex(0);
        inputRef.current?.focus();
    };

    // Keyboard navigation
    const handleKeyDown = (e) => {
        if (!showDropdown || filtered.length === 0) return;

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setSelectedIndex((prev) =>
                    prev < filtered.length - 1 ? prev + 1 : prev
                );
                break;
            case "ArrowUp":
                e.preventDefault();
                setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
                break;
            case "Enter":
                e.preventDefault();
                if (filtered[selectedIndex]) {
                    handleSelect(filtered[selectedIndex]);
                }
                break;
            case "Escape":
                setShowDropdown(false);
                setQuery("");
                break;
            default:
                break;
        }
    };

    // Auto-scroll selected item into view
    useEffect(() => {
        if (dropdownRef.current) {
            const selected = dropdownRef.current.children[selectedIndex];
            selected?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
    }, [selectedIndex]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                inputRef.current &&
                !inputRef.current.contains(e.target) &&
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target)
            ) {
                setShowDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative w-full">
            {/* Search Input */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setShowDropdown(true);
                        setSelectedIndex(0);
                    }}
                    onKeyDown={handleKeyDown}
                    onFocus={() => query && setShowDropdown(true)}
                    placeholder="Search medicine by name or code... (F3)"
                    className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                />
            </div>

            {/* Dropdown Results */}
            {showDropdown && query && (
                <div
                    ref={dropdownRef}
                    className="absolute z-50 mt-2 max-h-96 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-xl"
                >
                    {filtered.length > 0 ? (
                        filtered.map((product, index) => {
                            // Calculate available batches
                            const today = new Date();
                            const availableBatches = (product.batches || []).filter((b) => {
                                const expiry = new Date(b.expiry);
                                return b.qty > 0 && expiry >= today;
                            });

                            const isSelected = index === selectedIndex;

                            return (
                                <div
                                    key={product.id}
                                    onClick={() => handleSelect(product)}
                                    className={`cursor-pointer border-b border-gray-100 p-3 transition-colors last:border-b-0 ${isSelected
                                        ? "bg-green-50 text-green-900"
                                        : "hover:bg-gray-50"
                                        }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2">
                                                <Package className="h-4 w-4 text-green-600" />
                                                <span className="font-semibold text-gray-900">
                                                    {product.name}
                                                </span>
                                            </div>
                                            <div className="mt-1 flex items-center gap-4 text-xs text-gray-500">
                                                <span className="flex items-center gap-1">
                                                    <Hash className="h-3 w-3" />
                                                    {product.id}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    {availableBatches.length} batch
                                                    {availableBatches.length !== 1 ? "es" : ""} available
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-bold text-gray-900">
                                                ₹{availableBatches[0]?.rate || "N/A"}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                MRP: ₹{availableBatches[0]?.mrp || "N/A"}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="p-8 text-center text-gray-400">
                            <Package className="mx-auto mb-2 h-12 w-12 opacity-30" />
                            <p>No products found</p>
                            <p className="text-xs">Try a different search term</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProductSearch;
