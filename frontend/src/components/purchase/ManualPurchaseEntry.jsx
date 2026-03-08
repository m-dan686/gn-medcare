import React, { useState, useRef, useEffect } from 'react';
import useProductStore from '../../store/productStore';
import useSupplierStore from '../../store/supplierStore';
import { Save, Truck, Calendar, User, FileText, Plus, Trash2, Edit2, X } from 'lucide-react';

const ManualPurchaseEntry = () => {
    const {
        searchProducts,
        getBatchSuggestions,
        getBatchDetails,
        addStock
    } = useProductStore();

    const {
        searchSuppliers,
        getSupplierByName
    } = useSupplierStore();

    // Generate bill number based on financial year
    const generatePurchaseBillNo = () => {
        const today = new Date();
        const currentMonth = today.getMonth() + 1;
        const currentYear = today.getFullYear();
        const financialYear = currentMonth >= 4 ? currentYear : currentYear - 1;
        const storageKey = `purchaseBillCounter_${financialYear}`;
        let counter = parseInt(localStorage.getItem(storageKey) || '0', 10);
        counter += 1;
        localStorage.setItem(storageKey, counter.toString());
        return `PU-${financialYear}-${counter.toString().padStart(5, '0')}`;
    };

    const [purchaseBillNo] = useState(generatePurchaseBillNo());
    const [billDate] = useState(new Date().toLocaleDateString('en-GB'));
    const [supplierCode, setSupplierCode] = useState('');
    const [supplierName, setSupplierName] = useState('');
    const [supplierAddress, setSupplierAddress] = useState('');
    const [globalCashDisc, setGlobalCashDisc] = useState(0);

    const [currentRow, setCurrentRow] = useState({
        name: '',
        packing: '',
        batch: '',
        qty: 0,
        free: 0,
        purRate: 0,
        salesRate: 0,
        mrp: 0,
        disc: 0,
        gst: 0,
        expiry: '',
        amount: 0
    });

    const [productSuggestions, setProductSuggestions] = useState([]);
    const [batchSuggestions, setBatchSuggestions] = useState([]);
    const [supplierSuggestions, setSupplierSuggestions] = useState([]);
    const [cart, setCart] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);

    // Refs for Enter key navigation
    const supplierNameRef = useRef(null);
    const productNameRef = useRef(null);
    const packingRef = useRef(null);
    const batchRef = useRef(null);
    const qtyRef = useRef(null);
    const freeRef = useRef(null);
    const purRateRef = useRef(null);
    const salesRateRef = useRef(null);
    const mrpRef = useRef(null);
    const discRef = useRef(null);
    const gstRef = useRef(null);
    const expiryRef = useRef(null);
    const addButtonRef = useRef(null);

    // Handle supplier name search
    const handleSupplierNameChange = (val) => {
        setSupplierName(val);
        if (val.length > 1) {
            const matches = searchSuppliers(val);
            setSupplierSuggestions(matches);
        } else {
            setSupplierSuggestions([]);
        }
    };

    // Auto-fill supplier details
    const handleSupplierSelect = (supplier) => {
        setSupplierName(supplier.name);
        setSupplierCode(supplier.code);
        setSupplierAddress(supplier.address || '');
        setSupplierSuggestions([]);
    };

    // Handle product name search
    const handleProductSearch = (val) => {
        setCurrentRow(prev => ({ ...prev, name: val }));
        if (val.length > 1) {
            const matches = searchProducts(val);
            setProductSuggestions(matches);
        } else {
            setProductSuggestions([]);
        }
    };

    // Auto-fill product details and show batch suggestions
    const handleProductSelect = (productName) => {
        setCurrentRow(prev => ({ ...prev, name: productName }));
        setProductSuggestions([]);

        // Get batch suggestions for this product
        const batches = getBatchSuggestions(productName);
        setBatchSuggestions(batches);

        // Auto-fill from first batch if available
        if (batches.length > 0) {
            const firstBatch = batches[0];
            setCurrentRow(prev => ({
                ...prev,
                packing: firstBatch.packing || '',
                gst: firstBatch.gst || 0,
            }));
        }
    };

    // Handle batch selection
    const handleBatchChange = (val) => {
        setCurrentRow(prev => ({ ...prev, batch: val }));

        // Auto-fill details when batch is selected
        if (currentRow.name && val) {
            const batchDetails = getBatchDetails(currentRow.name, val);
            if (batchDetails) {
                setCurrentRow(prev => ({
                    ...prev,
                    batch: val,
                    mrp: batchDetails.mrp || 0,
                    salesRate: batchDetails.rate || 0,
                    purRate: batchDetails.purRate || 0,
                    gst: batchDetails.gst || 0,
                    packing: batchDetails.packing || '',
                    expiry: batchDetails.expiry || '',
                }));
            }
        }
    };

    // Calculate amount when qty or purRate changes
    useEffect(() => {
        const qty = parseFloat(currentRow.qty) || 0;
        const rate = parseFloat(currentRow.purRate) || 0;
        const disc = parseFloat(currentRow.disc) || parseFloat(globalCashDisc) || 0;
        const gst = parseFloat(currentRow.gst) || 0;

        // Amount = (Qty * Rate) - Discount + GST
        const baseAmount = qty * rate;
        const discountAmount = (baseAmount * disc) / 100;
        const afterDiscount = baseAmount - discountAmount;
        const gstAmount = (afterDiscount * gst) / 100;
        const finalAmount = afterDiscount + gstAmount;

        setCurrentRow(prev => ({ ...prev, amount: parseFloat(finalAmount.toFixed(2)) }));
    }, [currentRow.qty, currentRow.purRate, currentRow.disc, currentRow.gst, globalCashDisc]);

    // Apply global cash discount to all items
    useEffect(() => {
        if (globalCashDisc > 0) {
            setCart(prevCart => prevCart.map(item => {
                const qty = parseFloat(item.qty) || 0;
                const rate = parseFloat(item.purRate) || 0;
                const disc = parseFloat(globalCashDisc) || 0;
                const gst = parseFloat(item.gst) || 0;

                const baseAmount = qty * rate;
                const discountAmount = (baseAmount * disc) / 100;
                const afterDiscount = baseAmount - discountAmount;
                const gstAmount = (afterDiscount * gst) / 100;
                const finalAmount = afterDiscount + gstAmount;

                return {
                    ...item,
                    disc: globalCashDisc,
                    amount: parseFloat(finalAmount.toFixed(2))
                };
            }));
        }
    }, [globalCashDisc]);

    // Add to cart
    const addToGrid = () => {
        if (currentRow.name && currentRow.qty > 0) {
            if (editingIndex !== null) {
                // Update existing item
                const updatedCart = [...cart];
                updatedCart[editingIndex] = { ...currentRow };
                setCart(updatedCart);
                setEditingIndex(null);
            } else {
                // Add new item
                setCart([...cart, { ...currentRow }]);
            }

            // Reset current row
            setCurrentRow({
                name: '',
                packing: '',
                batch: '',
                qty: 0,
                free: 0,
                purRate: 0,
                salesRate: 0,
                mrp: 0,
                disc: globalCashDisc,
                gst: 0,
                expiry: '',
                amount: 0
            });
            setBatchSuggestions([]);

            // Focus back to product name
            productNameRef.current?.focus();
        }
    };

    // Edit item from cart
    const handleEdit = (index) => {
        setCurrentRow(cart[index]);
        setEditingIndex(index);
        productNameRef.current?.focus();
    };

    // Delete item from cart
    const handleDelete = (index) => {
        setCart(cart.filter((_, i) => i !== index));
    };

    // Handle Enter key navigation
    const handleKeyDown = (e, nextRef) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (nextRef === 'add') {
                addToGrid();
            } else if (nextRef) {
                nextRef.current?.focus();
            }
        }
    };

    const InputGroup = ({ label, icon: Icon, value, onChange, type = "text", placeholder, className, readOnly, inputRef, onKeyDown }) => (
        <div className={`space-y-1.5 ${className}`}>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide flex items-center gap-2">
                {Icon && <Icon className="w-3 h-3" />} {label}
            </label>
            <input
                ref={inputRef}
                type={type}
                value={value}
                onChange={onChange}
                onKeyDown={onKeyDown}
                readOnly={readOnly}
                placeholder={placeholder}
                className={`w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-500 transition-all ${readOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
            />
        </div>
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header Form */}
            <div className="bg-white rounded-xl shadow-sm border border-border p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                <InputGroup icon={FileText} label="Purchase No" value={purchaseBillNo} readOnly />
                <InputGroup icon={Calendar} label="Date" value={billDate} readOnly />

                {/* Supplier Name with Autocomplete */}
                <div className="relative">
                    <InputGroup
                        icon={User}
                        label="Supplier Name"
                        placeholder="Search Supplier"
                        value={supplierName}
                        onChange={(e) => handleSupplierNameChange(e.target.value)}
                        inputRef={supplierNameRef}
                        onKeyDown={(e) => handleKeyDown(e, productNameRef)}
                    />
                    {supplierSuggestions.length > 0 && (
                        <div className="absolute top-full left-0 w-full bg-white border border-slate-200 shadow-xl rounded-lg mt-1 z-50 max-h-48 overflow-auto">
                            {supplierSuggestions.map(supplier => (
                                <div
                                    key={supplier.id}
                                    className="px-3 py-2 hover:bg-primary-50 cursor-pointer text-sm"
                                    onClick={() => handleSupplierSelect(supplier)}
                                >
                                    <div className="font-semibold">{supplier.name}</div>
                                    <div className="text-xs text-slate-500">{supplier.code}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <InputGroup
                    icon={User}
                    label="Supplier Code"
                    placeholder="Auto-filled"
                    value={supplierCode}
                    onChange={(e) => setSupplierCode(e.target.value)}
                />
            </div>

            {/* Supplier Address */}
            {supplierAddress && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="text-xs font-semibold text-blue-700 mb-1">Supplier Address</div>
                    <div className="text-sm text-blue-900">{supplierAddress}</div>
                </div>
            )}

            {/* Global Cash Discount */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center gap-4">
                    <label className="text-sm font-semibold text-yellow-800">Global Cash Discount (%)</label>
                    <input
                        type="number"
                        value={globalCashDisc}
                        onChange={(e) => setGlobalCashDisc(parseFloat(e.target.value) || 0)}
                        className="w-32 bg-white border border-yellow-300 rounded-lg px-3 py-2 text-sm"
                        placeholder="0"
                    />
                    <span className="text-xs text-yellow-700">Applied to all products</span>
                </div>
            </div>

            {/* Product Entry */}
            <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
                <div className="p-4 bg-slate-50/50 border-b border-border flex items-center justify-between">
                    <h3 className="font-bold text-slate-700 flex items-center gap-2">
                        <Plus className="w-4 h-4 text-primary-600" />
                        {editingIndex !== null ? 'Edit Item' : 'Add Items'}
                    </h3>
                    {editingIndex !== null && (
                        <button
                            onClick={() => {
                                setEditingIndex(null);
                                setCurrentRow({
                                    name: '', packing: '', batch: '', qty: 0, free: 0,
                                    purRate: 0, salesRate: 0, mrp: 0, disc: globalCashDisc,
                                    gst: 0, expiry: '', amount: 0
                                });
                            }}
                            className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm"
                        >
                            <X className="w-4 h-4" /> Cancel Edit
                        </button>
                    )}
                </div>

                {/* Entry Row */}
                <div className="p-4 grid grid-cols-12 gap-3 items-end bg-primary-50/10 mb-4 border-b border-border pb-6">
                    {/* Product Name with Autocomplete */}
                    <div className="col-span-3 relative">
                        <InputGroup
                            label="Product"
                            value={currentRow.name}
                            onChange={(e) => handleProductSearch(e.target.value)}
                            placeholder="Search..."
                            inputRef={productNameRef}
                            onKeyDown={(e) => handleKeyDown(e, packingRef)}
                        />
                        {productSuggestions.length > 0 && (
                            <div className="absolute top-full left-0 w-full bg-white border border-slate-200 shadow-xl rounded-lg mt-1 z-50 max-h-48 overflow-auto">
                                {productSuggestions.map((product, idx) => (
                                    <div
                                        key={idx}
                                        className="px-3 py-2 hover:bg-primary-50 cursor-pointer text-sm"
                                        onClick={() => handleProductSelect(product.name)}
                                    >
                                        {product.name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="col-span-1">
                        <InputGroup
                            label="Pack"
                            value={currentRow.packing}
                            onChange={e => setCurrentRow({ ...currentRow, packing: e.target.value })}
                            inputRef={packingRef}
                            onKeyDown={(e) => handleKeyDown(e, batchRef)}
                        />
                    </div>

                    {/* Batch with Autocomplete */}
                    <div className="col-span-1 relative">
                        <InputGroup
                            label="Batch"
                            value={currentRow.batch}
                            onChange={e => handleBatchChange(e.target.value)}
                            inputRef={batchRef}
                            onKeyDown={(e) => handleKeyDown(e, qtyRef)}
                        />
                        {batchSuggestions.length > 0 && (
                            <div className="absolute top-full left-0 w-full bg-white border border-slate-200 shadow-xl rounded-lg mt-1 z-50 max-h-48 overflow-auto">
                                {batchSuggestions.map((batch, idx) => (
                                    <div
                                        key={idx}
                                        className="px-3 py-2 hover:bg-primary-50 cursor-pointer text-xs"
                                        onClick={() => handleBatchChange(batch.batch)}
                                    >
                                        <div className="font-semibold">{batch.batch}</div>
                                        <div className="text-slate-500">Exp: {batch.expiry} | MRP: ₹{batch.mrp}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="col-span-1">
                        <InputGroup
                            type="number"
                            label="Qty"
                            value={currentRow.qty}
                            onChange={e => setCurrentRow({ ...currentRow, qty: parseFloat(e.target.value) || 0 })}
                            inputRef={qtyRef}
                            onKeyDown={(e) => handleKeyDown(e, freeRef)}
                        />
                    </div>

                    <div className="col-span-1">
                        <InputGroup
                            type="number"
                            label="Free"
                            value={currentRow.free}
                            onChange={e => setCurrentRow({ ...currentRow, free: parseFloat(e.target.value) || 0 })}
                            inputRef={freeRef}
                            onKeyDown={(e) => handleKeyDown(e, purRateRef)}
                        />
                    </div>

                    <div className="col-span-1">
                        <InputGroup
                            type="number"
                            label="Pur Rate"
                            value={currentRow.purRate}
                            onChange={e => setCurrentRow({ ...currentRow, purRate: parseFloat(e.target.value) || 0 })}
                            inputRef={purRateRef}
                            onKeyDown={(e) => handleKeyDown(e, salesRateRef)}
                        />
                    </div>

                    <div className="col-span-1">
                        <InputGroup
                            type="number"
                            label="Sales Rate"
                            value={currentRow.salesRate}
                            onChange={e => setCurrentRow({ ...currentRow, salesRate: parseFloat(e.target.value) || 0 })}
                            inputRef={salesRateRef}
                            onKeyDown={(e) => handleKeyDown(e, mrpRef)}
                        />
                    </div>

                    <div className="col-span-1">
                        <InputGroup
                            type="number"
                            label="MRP"
                            value={currentRow.mrp}
                            onChange={e => setCurrentRow({ ...currentRow, mrp: parseFloat(e.target.value) || 0 })}
                            inputRef={mrpRef}
                            onKeyDown={(e) => handleKeyDown(e, discRef)}
                        />
                    </div>

                    <div className="col-span-1">
                        <InputGroup
                            type="number"
                            label="Disc%"
                            value={currentRow.disc || globalCashDisc}
                            onChange={e => setCurrentRow({ ...currentRow, disc: parseFloat(e.target.value) || 0 })}
                            inputRef={discRef}
                            onKeyDown={(e) => handleKeyDown(e, gstRef)}
                        />
                    </div>

                    <div className="col-span-1">
                        <InputGroup
                            type="number"
                            label="GST%"
                            value={currentRow.gst}
                            onChange={e => setCurrentRow({ ...currentRow, gst: parseFloat(e.target.value) || 0 })}
                            inputRef={gstRef}
                            onKeyDown={(e) => handleKeyDown(e, expiryRef)}
                        />
                    </div>

                    <div className="col-span-1">
                        <InputGroup
                            label="Exp"
                            value={currentRow.expiry}
                            onChange={e => setCurrentRow({ ...currentRow, expiry: e.target.value })}
                            placeholder="MM/YY"
                            inputRef={expiryRef}
                            onKeyDown={(e) => handleKeyDown(e, 'add')}
                        />
                    </div>

                    <div className="col-span-1 flex flex-col gap-1">
                        <label className="text-xs font-semibold text-slate-500">Amount</label>
                        <div className="font-bold text-lg text-green-600">₹{currentRow.amount.toFixed(2)}</div>
                    </div>

                    <div className="col-span-1 flex justify-end items-end">
                        <button
                            ref={addButtonRef}
                            onClick={addToGrid}
                            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg shadow-sm transition-colors flex items-center gap-2"
                        >
                            {editingIndex !== null ? (
                                <>
                                    <Save className="w-4 h-4" /> Update
                                </>
                            ) : (
                                <>
                                    <Plus className="w-4 h-4" /> Add
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-border">
                            <tr>
                                <th className="px-4 py-3">Product Name</th>
                                <th className="px-4 py-3">Batch</th>
                                <th className="px-4 py-3">Qty</th>
                                <th className="px-4 py-3">Free</th>
                                <th className="px-4 py-3">Pur Rate</th>
                                <th className="px-4 py-3">Disc%</th>
                                <th className="px-4 py-3">GST%</th>
                                <th className="px-4 py-3">Amount</th>
                                <th className="px-4 py-3">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {cart.map((item, i) => (
                                <tr key={i} className={`hover:bg-slate-50 transition-colors ${editingIndex === i ? 'bg-yellow-50' : ''}`}>
                                    <td className="px-4 py-3 font-medium text-slate-800">
                                        {item.name} <span className="text-xs text-slate-400 ml-1">({item.packing})</span>
                                    </td>
                                    <td className="px-4 py-3 font-mono text-slate-600">{item.batch}</td>
                                    <td className="px-4 py-3">{item.qty}</td>
                                    <td className="px-4 py-3 text-green-600">{item.free}</td>
                                    <td className="px-4 py-3 font-mono">₹{item.purRate}</td>
                                    <td className="px-4 py-3">{item.disc}%</td>
                                    <td className="px-4 py-3">{item.gst}%</td>
                                    <td className="px-4 py-3 font-bold text-slate-800">₹{item.amount}</td>
                                    <td className="px-4 py-3 flex gap-2">
                                        <button
                                            onClick={() => handleEdit(i)}
                                            className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 p-1.5 rounded-full transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(i)}
                                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-full transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {cart.length === 0 && (
                                <tr>
                                    <td colSpan="9" className="px-4 py-8 text-center text-slate-400 italic">No items added yet</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-6">
                <div className="bg-primary-900 text-white p-6 rounded-2xl shadow-soft min-w-[300px] relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-primary-200 text-xs font-bold uppercase tracking-widest mb-1">Total Payable</p>
                        <h2 className="text-4xl font-bold">₹ {cart.reduce((acc, item) => acc + item.amount, 0).toFixed(2)}</h2>
                        <button
                            onClick={() => {
                                if (cart.length === 0) return alert("Please add items first");
                                addStock(cart);
                                alert("Purchase Saved Successfully! Stock Updated.");
                                setCart([]);
                            }}
                            className="mt-4 w-full bg-white text-primary-900 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
                        >
                            <Save className="w-4 h-4" /> Confirm & Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManualPurchaseEntry;
