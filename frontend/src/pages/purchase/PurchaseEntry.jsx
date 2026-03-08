import React, { useState, useRef, useEffect } from 'react';
import useProductStore from '../../store/productStore';
import useSupplierStore from '../../store/supplierStore';
import AIPurchaseUpload from '../../components/purchase/AIPurchaseUpload';
import AIPurchasePreview from '../../components/purchase/AIPurchasePreview';
import {
    PackagePlus, Save, Printer, Sparkles,
    Keyboard, Calendar, CreditCard, Truck, FileText,
    Box, Percent, DollarSign, Tag, Archive,
    ChevronDown, ChevronUp, Plus, Trash2, Edit2, X, User
} from 'lucide-react';
import { saveBill } from '../../services/billService';
import { useNavigate } from 'react-router-dom';
import { demoPurchaseBills } from '../../data/demoBills';

const PurchaseEntry = () => {
    const navigate = useNavigate();
    const {
        addStock,
        products,
        searchProducts,
        getBatchSuggestions,
        getBatchDetails
    } = useProductStore();

    const {
        searchSuppliers,
        getSupplierByName
    } = useSupplierStore();

    const [mode, setMode] = useState('manual');
    const [extractedData, setExtractedData] = useState([]);
    const [showShortcuts, setShowShortcuts] = useState(true);

    // Generate purchase bill number based on financial year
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

    // Supplier state
    const [supplierCode, setSupplierCode] = useState('');
    const [supplierName, setSupplierName] = useState('');
    const [supplierAddress, setSupplierAddress] = useState('');
    const [globalCashDisc, setGlobalCashDisc] = useState(0);
    const [supplierSuggestions, setSupplierSuggestions] = useState([]);

    // Matching Screenshot Input Fields
    const [entry, setEntry] = useState({
        purchaseNo: generatePurchaseBillNo(),
        invoiceNo: '',
        parcelNo: '',
        purchaseDate: new Date().toISOString().split('T')[0],
        invoiceDate: new Date().toISOString().split('T')[0],
        noOfItems: '',
        purchaseType: 'Local',
        supplierAds: '',
        totalQty: '',
        manufacturer: '',
        cashDiscAmt: '',
        suppPinGst: '',
        differentAmt: '',
        billType: 'Credit',
        invoiceAmt: '',
        totalOutstand: '',
        totalBills: '',

        // Product Grid
        name: '',
        packing: '',
        batch: '',
        qty: '',
        free: '',
        purRate: '',
        salRate: '',
        mrp: '',
        pDisPerc: '',
        mfr: '',
        expiry: '',
        taxPerc: '18',
        offer: '',
        stAmt: '',
        amt: ''
    });

    const [productSuggestions, setProductSuggestions] = useState([]);
    const [batchSuggestions, setBatchSuggestions] = useState([]);
    const [cart, setCart] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);
    const [filteredDemoBills, setFilteredDemoBills] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Suggestion logic for Purchase No
    useEffect(() => {
        if (!entry.purchaseNo || entry.purchaseNo.length < 3 || !showSuggestions) {
            setFilteredDemoBills([]);
            return;
        }

        const filtered = demoPurchaseBills.filter(b =>
            b.billNo.toLowerCase().includes(entry.purchaseNo.toLowerCase())
        );
        setFilteredDemoBills(filtered);
    }, [entry.purchaseNo, showSuggestions]);

    const handleSelectDemoBill = (bill) => {
        setEntry({ ...entry, purchaseNo: bill.billNo, status: bill.status, invoiceAmt: bill.amount });
        setSupplierName(bill.supplier);
        setFilteredDemoBills([]);
        setShowSuggestions(false);
    };

    // Refs for Enter key navigation
    const supplierNameRef = useRef(null);
    const productNameRef = useRef(null);
    const packingRef = useRef(null);
    const batchRef = useRef(null);
    const qtyRef = useRef(null);
    const freeRef = useRef(null);
    const purRateRef = useRef(null);
    const salRateRef = useRef(null);
    const mrpRef = useRef(null);
    const pDisPercRef = useRef(null);
    const taxPercRef = useRef(null);
    const expiryRef = useRef(null);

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
        setEntry(prev => ({ ...prev, suppPinGst: supplier.gst || '' }));
    };

    // Handle product name search
    const handleProductSearch = (val) => {
        setEntry(prev => ({ ...prev, name: val }));
        if (val.length > 1) {
            const matches = searchProducts(val);
            setProductSuggestions(matches);
        } else {
            setProductSuggestions([]);
        }
    };

    // Auto-fill product details and show batch suggestions
    const handleProductSelect = (productName) => {
        setEntry(prev => ({ ...prev, name: productName }));
        setProductSuggestions([]);

        // Get batch suggestions for this product
        const batches = getBatchSuggestions(productName);
        setBatchSuggestions(batches);

        // Auto-fill from first batch if available
        if (batches.length > 0) {
            const firstBatch = batches[0];
            setEntry(prev => ({
                ...prev,
                packing: firstBatch.packing || '',
                taxPerc: firstBatch.gst || 18,
            }));
        }
    };

    // Handle batch selection
    const handleBatchChange = (val) => {
        setEntry(prev => ({ ...prev, batch: val }));

        // Auto-fill details when batch is selected OR when typing new batch
        if (entry.name && val) {
            // First try to find exact batch match
            const batchDetails = getBatchDetails(entry.name, val);

            if (batchDetails) {
                // Exact batch found - use its details
                setEntry(prev => ({
                    ...prev,
                    batch: val,
                    mrp: batchDetails.mrp || 0,
                    salRate: batchDetails.rate || 0,
                    purRate: batchDetails.purRate || 0,
                    taxPerc: batchDetails.gst || 18,
                    packing: batchDetails.packing || '',
                    expiry: batchDetails.expiry || '',
                    mfr: batchDetails.mfr || '',
                }));
            } else {
                // New batch number - auto-fill rates from any existing batch of same product
                const existingBatches = getBatchSuggestions(entry.name);
                if (existingBatches.length > 0) {
                    const referenceBatch = existingBatches[0]; // Use first batch as reference
                    setEntry(prev => ({
                        ...prev,
                        batch: val,
                        mrp: referenceBatch.mrp || 0,
                        salRate: referenceBatch.rate || 0,
                        purRate: referenceBatch.purRate || 0,
                        taxPerc: referenceBatch.gst || 18,
                        packing: referenceBatch.packing || '',
                        mfr: referenceBatch.mfr || '',
                        // Don't auto-fill expiry for new batch - user should enter it
                    }));
                }
            }
        }
    };

    // Calculate amount when qty or purRate changes
    useEffect(() => {
        const qty = parseFloat(entry.qty) || 0;
        const rate = parseFloat(entry.purRate) || 0;
        const disc = parseFloat(entry.pDisPerc) || parseFloat(globalCashDisc) || 0;
        const gst = parseFloat(entry.taxPerc) || 0;

        // Amount = (Qty * Rate) - Discount + GST
        const baseAmount = qty * rate;
        const discountAmount = (baseAmount * disc) / 100;
        const afterDiscount = baseAmount - discountAmount;
        const gstAmount = (afterDiscount * gst) / 100;
        const finalAmount = afterDiscount + gstAmount;

        setEntry(prev => ({ ...prev, amt: parseFloat(finalAmount.toFixed(2)) }));
    }, [entry.qty, entry.purRate, entry.pDisPerc, entry.taxPerc, globalCashDisc]);

    // Apply global cash discount to all items
    useEffect(() => {
        if (globalCashDisc > 0) {
            setCart(prevCart => prevCart.map(item => {
                const qty = parseFloat(item.qty) || 0;
                const rate = parseFloat(item.purRate) || 0;
                const disc = parseFloat(globalCashDisc) || 0;
                const gst = parseFloat(item.taxPerc) || 0;

                const baseAmount = qty * rate;
                const discountAmount = (baseAmount * disc) / 100;
                const afterDiscount = baseAmount - discountAmount;
                const gstAmount = (afterDiscount * gst) / 100;
                const finalAmount = afterDiscount + gstAmount;

                return {
                    ...item,
                    pDisPerc: globalCashDisc,
                    amt: parseFloat(finalAmount.toFixed(2))
                };
            }));
        }
        setEntry(prev => ({ ...prev, cashDiscPerc: globalCashDisc }));
    }, [globalCashDisc]);

    const handleUploadComplete = (data) => {
        setExtractedData(data);
        setMode('preview');
    };

    const handleConfirmAI = (data) => {
        alert("AI Purchase Entry Saved!");
        setMode('manual');
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEntry(prev => ({ ...prev, [name]: value }));
    };

    const handleAdd = () => {
        if (entry.name && parseFloat(entry.qty) > 0) {
            if (editingIndex !== null) {
                // Update existing item
                const updatedCart = [...cart];
                updatedCart[editingIndex] = { ...entry };
                setCart(updatedCart);
                setEditingIndex(null);
            } else {
                // Add new item
                setCart([...cart, { ...entry }]);
            }

            // Clear Product Fields
            setEntry(prev => ({
                ...prev,
                name: '', packing: '', batch: '', qty: '', free: '',
                purRate: '', salRate: '', mrp: '', pDisPerc: globalCashDisc, mfr: '',
                expiry: '', offer: '', stAmt: '', amt: '', taxPerc: '18'
            }));
            setBatchSuggestions([]);
            productNameRef.current?.focus();
        }
    };

    // Edit item from cart
    const handleEdit = (index) => {
        setEntry(cart[index]);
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
                handleAdd();
            } else if (nextRef) {
                nextRef.current?.focus();
            }
        }
    };

    // Dense Input Component
    const DenseInput = ({ label, value, onChange, name, placeholder, type = "text", readOnly, className = "", colSpan = "col-span-1", inputRef, onKeyDown }) => (
        <div className={`flex flex-col ${colSpan} ${className}`}>
            <label className="text-[9px] font-bold text-emerald-800 uppercase tracking-wider mb-0.5 truncate bg-emerald-50/50 px-1 rounded-t-sm">
                {label}
            </label>
            <input
                ref={inputRef}
                type={type}
                name={name}
                value={value || ''}
                onChange={onChange}
                onKeyDown={onKeyDown}
                readOnly={readOnly}
                className={`w-full bg-white border border-emerald-200 rounded-b-sm px-1.5 py-1 text-[11px] font-bold text-emerald-900 outline-none focus:ring-1 focus:ring-yellow-400 focus:border-yellow-400 transition-all h-6 shadow-sm placeholder-emerald-200 ${readOnly ? 'bg-gray-50 text-gray-500' : ''}`}
                placeholder={placeholder}
            />
        </div>
    );

    const renderManualEntry = () => (
        <div className="flex flex-col h-full overflow-hidden animate-in fade-in duration-300">
            {/* Top Inputs Grid - Dense Layout for High Information Density */}
            <div className="bg-white rounded-lg p-2 shadow-sm border border-emerald-100 mb-2 shrink-0">
                <div className="grid grid-cols-10 gap-1 mb-1">
                    <div className="col-span-1 relative">
                        <DenseInput
                            label="Purchase No"
                            value={entry.purchaseNo}
                            name="purchaseNo"
                            onChange={(e) => {
                                handleChange(e);
                                setShowSuggestions(true);
                            }}
                            onFocus={() => setShowSuggestions(true)}
                        />
                        {filteredDemoBills.length > 0 && showSuggestions && (
                            <div className="suggestion-box w-64 text-slate-800 font-sans shadow-2xl">
                                {filteredDemoBills.map((bill, idx) => (
                                    <div
                                        key={idx}
                                        className="suggestion-item"
                                        onClick={() => handleSelectDemoBill(bill)}
                                    >
                                        <span className="bill-no">{bill.billNo}</span>
                                        <span className="party-name">{bill.supplier}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <DenseInput label="Invoice No" value={entry.invoiceNo} onChange={handleChange} name="invoiceNo" colSpan="col-span-1" />

                    {/* Supplier Name with Autocomplete */}
                    <div className="col-span-2 relative">
                        <DenseInput
                            label="Supplier Name"
                            value={supplierName}
                            onChange={(e) => handleSupplierNameChange(e.target.value)}
                            name="supplierName"
                            placeholder="Search..."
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

                    <DenseInput label="Supplier Code" value={supplierCode} onChange={(e) => setSupplierCode(e.target.value)} name="supplierCode" colSpan="col-span-1" />
                    <DenseInput label="Parcel No" value={entry.parcelNo} onChange={handleChange} name="parcelNo" colSpan="col-span-1" />

                    {/* Centered Date Block */}
                    <div className="col-span-2 grid grid-cols-2 gap-1 bg-yellow-50 p-0.5 rounded border border-yellow-100">
                        <DenseInput label="Pur Date" type="date" value={entry.purchaseDate} onChange={handleChange} name="purchaseDate" colSpan="" className="bg-transparent" />
                        <DenseInput label="Inv Date" type="date" value={entry.invoiceDate} onChange={handleChange} name="invoiceDate" colSpan="" className="bg-transparent" />
                    </div>

                    <DenseInput label="No of Items" value={cart.length} readOnly colSpan="col-span-1" />
                    <DenseInput label="Bill Type" value={entry.billType} readOnly colSpan="col-span-1" className="text-red-600" />
                </div>

                {/* Supplier Address Display */}
                {supplierAddress && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-1">
                        <div className="text-[9px] font-semibold text-blue-700 mb-0.5">Supplier Address</div>
                        <div className="text-[11px] text-blue-900">{supplierAddress}</div>
                    </div>
                )}

                {/* Global Cash Discount */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 mb-1">
                    <div className="flex items-center gap-4">
                        <label className="text-[10px] font-bold text-yellow-800">Global Cash Discount (%)</label>
                        <input
                            type="number"
                            value={globalCashDisc}
                            onChange={(e) => setGlobalCashDisc(parseFloat(e.target.value) || 0)}
                            className="w-20 bg-white border border-yellow-300 rounded px-2 py-1 text-[11px]"
                            placeholder="0"
                        />
                        <span className="text-[9px] text-yellow-700">Applied to all products</span>
                    </div>
                </div>

                <div className="grid grid-cols-10 gap-1">
                    <DenseInput label="Local/OS" value={entry.purchaseType} onChange={handleChange} name="purchaseType" colSpan="col-span-1" />
                    <DenseInput label="Supplier Ads" value={entry.supplierAds} onChange={handleChange} name="supplierAds" colSpan="col-span-2" />
                    <DenseInput label="Total Qty" value={cart.reduce((sum, item) => sum + (parseFloat(item.qty) || 0), 0)} readOnly colSpan="col-span-1" />
                    <DenseInput label="Manufacturer" value={entry.manufacturer} onChange={handleChange} name="manufacturer" colSpan="col-span-1" />
                    <DenseInput label="Supp. Pin/GST" value={entry.suppPinGst} onChange={handleChange} name="suppPinGst" colSpan="col-span-2" />
                    <DenseInput label="Invoice Amt" value={entry.invoiceAmt} onChange={handleChange} name="invoiceAmt" colSpan="col-span-1" className="bg-yellow-100" />
                    <DenseInput label="Total Outstand" value={entry.totalOutstand} readOnly colSpan="col-span-2" />
                </div>
            </div>

            {/* Main Table Grid */}
            <div className="flex-1 bg-white rounded-lg shadow-md border border-emerald-100 flex flex-col overflow-hidden mb-2">
                <div className="bg-[#FFFDE7] border-b border-emerald-200 grid grid-cols-[30px_1fr_60px_80px_40px_40px_60px_60px_60px_40px_40px_80px_40px_60px_40px_60px] gap-0 text-[10px] font-bold text-emerald-900 sticky top-0 uppercase tracking-tight items-center py-1">
                    <div className="px-1 text-center border-r border-emerald-100">Sno</div>
                    <div className="px-1 border-r border-emerald-100">Product Name</div>
                    <div className="px-1 border-r border-emerald-100">Packing</div>
                    <div className="px-1 border-r border-emerald-100">Batch</div>
                    <div className="px-1 text-center border-r border-emerald-100">Qty</div>
                    <div className="px-1 text-center border-r border-emerald-100">Free</div>
                    <div className="px-1 text-right border-r border-emerald-100">Pur.Rate</div>
                    <div className="px-1 text-right border-r border-emerald-100">Sal.Rate</div>
                    <div className="px-1 text-right border-r border-emerald-100">MRP</div>
                    <div className="px-1 text-center border-r border-emerald-100">PDis%</div>
                    <div className="px-1 text-center border-r border-emerald-100">Mfr</div>
                    <div className="px-1 border-r border-emerald-100">Expiry</div>
                    <div className="px-1 text-center border-r border-emerald-100">Tax%</div>
                    <div className="px-1 text-center border-r border-emerald-100">Offer</div>
                    <div className="px-1 text-right border-r border-emerald-100">St.Amt</div>
                    <div className="px-1 text-right">Amt</div>
                </div>

                {/* Input Row */}
                <div className="bg-emerald-50 grid grid-cols-[30px_1fr_60px_80px_40px_40px_60px_60px_60px_40px_40px_80px_40px_60px_40px_60px] gap-0 p-0.5 border-b border-emerald-200 items-center">
                    <div className="text-center font-bold text-emerald-700 text-xs">
                        {editingIndex !== null ? <Edit2 className="w-3 h-3 mx-auto" /> : '+'}
                    </div>

                    {/* Product Name with Autocomplete */}
                    <div className="relative">
                        <input
                            ref={productNameRef}
                            className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 font-bold"
                            value={entry.name || ''}
                            onChange={(e) => handleProductSearch(e.target.value)}
                            name="name"
                            placeholder="ITEM NAME"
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

                    <input ref={packingRef} className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400" value={entry.packing || ''} onChange={handleChange} name="packing" onKeyDown={(e) => handleKeyDown(e, batchRef)} />

                    {/* Batch with Autocomplete */}
                    <div className="relative">
                        <input
                            ref={batchRef}
                            className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 uppercase font-mono"
                            value={entry.batch || ''}
                            onChange={(e) => handleBatchChange(e.target.value)}
                            name="batch"
                            onKeyDown={(e) => handleKeyDown(e, qtyRef)}
                        />
                        {batchSuggestions.length > 0 && (
                            <div className="absolute top-full left-0 w-64 bg-white border border-slate-200 shadow-xl rounded-lg mt-1 z-50 max-h-48 overflow-auto">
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

                    <input ref={qtyRef} type="number" className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-center font-bold" value={entry.qty || ''} onChange={handleChange} name="qty" onKeyDown={(e) => handleKeyDown(e, freeRef)} />
                    <input ref={freeRef} type="number" className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-center" value={entry.free || ''} onChange={handleChange} name="free" onKeyDown={(e) => handleKeyDown(e, purRateRef)} />
                    <input ref={purRateRef} type="number" className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-right font-mono" value={entry.purRate || ''} onChange={handleChange} name="purRate" onKeyDown={(e) => handleKeyDown(e, salRateRef)} />
                    <input ref={salRateRef} type="number" className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-right font-mono" value={entry.salRate || ''} onChange={handleChange} name="salRate" onKeyDown={(e) => handleKeyDown(e, mrpRef)} />
                    <input ref={mrpRef} type="number" className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-right font-mono" value={entry.mrp || ''} onChange={handleChange} name="mrp" onKeyDown={(e) => handleKeyDown(e, pDisPercRef)} />
                    <input ref={pDisPercRef} type="number" className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-center" value={entry.pDisPerc || globalCashDisc} onChange={handleChange} name="pDisPerc" onKeyDown={(e) => handleKeyDown(e, taxPercRef)} />
                    <input className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-center" value={entry.mfr || ''} onChange={handleChange} name="mfr" />
                    <input ref={expiryRef} type="date" className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-[9px] outline-none focus:ring-1 focus:ring-yellow-400" value={entry.expiry || ''} onChange={handleChange} name="expiry" onKeyDown={(e) => handleKeyDown(e, 'add')} />
                    <input ref={taxPercRef} type="number" className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-center" value={entry.taxPerc || ''} onChange={handleChange} name="taxPerc" />
                    <input className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-center" value={entry.offer || ''} onChange={handleChange} name="offer" />
                    <input className="w-full bg-white border border-emerald-300 rounded-sm px-1 py-0.5 text-xs outline-none focus:ring-1 focus:ring-yellow-400 text-right" value={entry.stAmt || ''} onChange={handleChange} name="stAmt" />
                    <div className="flex gap-1 items-center">
                        <div className="text-xs font-bold text-green-600">₹{entry.amt || 0}</div>
                        <button onClick={handleAdd} className="text-emerald-600 hover:text-yellow-600">
                            {editingIndex !== null ? <Save className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        </button>
                    </div>
                </div>

                {/* Table Body */}
                <div className="flex-1 bg-white overflow-y-auto">
                    {cart.map((item, i) => (
                        <div key={i} className={`grid grid-cols-[30px_1fr_60px_80px_40px_40px_60px_60px_60px_40px_40px_80px_40px_60px_40px_60px] gap-0 border-b border-emerald-50 text-[10px] items-center py-1 hover:bg-emerald-50 ${editingIndex === i ? 'bg-yellow-50' : ''}`}>
                            <div className="px-1 text-center">{i + 1}</div>
                            <div className="px-1 font-semibold">{item.name}</div>
                            <div className="px-1">{item.packing}</div>
                            <div className="px-1 font-mono">{item.batch}</div>
                            <div className="px-1 text-center">{item.qty}</div>
                            <div className="px-1 text-center text-green-600">{item.free}</div>
                            <div className="px-1 text-right font-mono">₹{item.purRate}</div>
                            <div className="px-1 text-right font-mono">₹{item.salRate}</div>
                            <div className="px-1 text-right font-mono">₹{item.mrp}</div>
                            <div className="px-1 text-center">{item.pDisPerc}%</div>
                            <div className="px-1 text-center">{item.mfr}</div>
                            <div className="px-1 text-[9px]">{item.expiry}</div>
                            <div className="px-1 text-center">{item.taxPerc}%</div>
                            <div className="px-1 text-center">{item.offer}</div>
                            <div className="px-1 text-right">{item.stAmt}</div>
                            <div className="px-1 text-right font-bold flex items-center gap-1">
                                ₹{item.amt}
                                <button onClick={() => handleEdit(i)} className="text-blue-500 hover:text-blue-700">
                                    <Edit2 className="w-3 h-3" />
                                </button>
                                <button onClick={() => handleDelete(i)} className="text-red-500 hover:text-red-700">
                                    <Trash2 className="w-3 h-3" />
                                </button>
                            </div>
                        </div>
                    ))}
                    {cart.length === 0 && (
                        <div className="text-center py-8 text-slate-400 italic text-sm">No items added yet</div>
                    )}
                </div>
            </div>

            {/* Footer with Total */}
            <div className="bg-emerald-900 text-white p-4 rounded-lg flex justify-between items-center">
                <div>
                    <div className="text-xs uppercase text-emerald-200">Total Items: {cart.length}</div>
                    <div className="text-xs uppercase text-emerald-200">Total Qty: {cart.reduce((sum, item) => sum + (parseFloat(item.qty) || 0), 0)}</div>
                </div>
                <div className="text-right">
                    <div className="text-xs uppercase text-emerald-200">Total Payable</div>
                    <div className="text-3xl font-bold text-yellow-400">₹ {cart.reduce((acc, item) => acc + (parseFloat(item.amt) || 0), 0).toFixed(2)}</div>
                </div>
                <button
                    onClick={() => {
                        // Validation
                        if (cart.length === 0) {
                            return alert("❌ Please add items to the cart first!");
                        }
                        if (!supplierName || supplierName.trim() === '') {
                            return alert("❌ Please enter Supplier Name!");
                        }
                        if (!supplierCode || supplierCode.trim() === '') {
                            return alert("❌ Please enter Supplier Code!");
                        }
                        if (!entry.invoiceAmt || entry.invoiceAmt.trim() === '') {
                            return alert("❌ Please enter Invoice Amount!");
                        }

                        // All validations passed - save

                        const grandTotal = cart.reduce((acc, item) => acc + (parseFloat(item.amt) || 0), 0);
                        const purchaseBillData = {
                            billNumber: entry.purchaseNo,
                            type: "purchase",
                            branchId: "BR001",
                            party: {
                                name: supplierName,
                                mobile: "", // Could add from supplier store if needed
                                address: supplierAddress
                            },
                            items: cart.map(item => ({
                                productId: item.name, // Using name as ID for mock
                                productName: item.name,
                                batch: item.batch,
                                expiry: item.expiry,
                                quantity: parseFloat(item.qty),
                                rate: parseFloat(item.purRate),
                                discountPercent: parseFloat(item.pDisPerc) || 0,
                                taxPercent: parseFloat(item.taxPerc) || 18,
                                total: parseFloat(item.amt)
                            })),
                            totals: {
                                subTotal: grandTotal, // Simplifying for purchase
                                taxAmount: 0,
                                discountAmount: 0,
                                grandTotal,
                                paidAmount: grandTotal,
                                balanceAmount: 0
                            },
                            paymentMode: entry.billType,
                            status: "Saved",
                            shareHistory: []
                        };

                        const saved = saveBill(purchaseBillData);
                        addStock(cart);
                        alert("✅ Purchase Saved Successfully! Stock Updated.");
                        navigate(`/purchase/bill/${saved.id}`);
                    }}
                    className="bg-white text-emerald-900 px-6 py-3 rounded-xl font-bold hover:bg-yellow-400 transition-colors flex items-center gap-2"
                >
                    <Save className="w-4 h-4" /> Confirm & Save
                </button>
            </div>
        </div>
    );

    return (
        <div className="animate-in fade-in space-y-2 h-[calc(100vh-80px)] font-sans">
            {/* Mode Toggle Header */}
            <div className="flex justify-between items-center bg-white p-2 rounded-lg shadow-sm border border-emerald-100 shrink-0">
                <div className="flex items-center gap-2">
                    <div className="bg-yellow-400 p-1.5 rounded-md shadow-sm">
                        <FileText className="w-5 h-5 text-emerald-900" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-emerald-900 leading-tight uppercase font-heading">Purchase Entry</h1>
                        <p className="text-[10px] text-emerald-600 font-bold">Manage Invoices & Stock</p>
                    </div>
                </div>

                <div className="flex bg-emerald-50 p-1 rounded-md border border-emerald-100">
                    <button onClick={() => setMode('manual')} className={`px-3 py-1 rounded text-xs font-bold transition-all ${mode === 'manual' ? 'bg-yellow-400 text-emerald-900 shadow-sm' : 'text-emerald-600'}`}>Manual</button>
                    <button onClick={() => setMode('upload')} className={`px-3 py-1 rounded text-xs font-bold transition-all ${mode === 'upload' ? 'bg-emerald-600 text-white shadow-sm' : 'text-emerald-600'}`}>AI Upload</button>
                </div>
            </div>

            {mode === 'manual' && renderManualEntry()}
            {mode === 'upload' && (
                <div className="bg-white p-6 border border-emerald-100 shadow-sm rounded-lg h-full flex flex-col items-center justify-center">
                    <Sparkles className="w-12 h-12 text-yellow-400 mb-4 animate-pulse" />
                    <h2 className="text-xl font-bold text-emerald-900 mb-2">AI Invoice Processing</h2>
                    <AIPurchaseUpload onUploadComplete={handleUploadComplete} />
                </div>
            )}
            {mode === 'preview' && (
                <div className="bg-white p-4 border border-emerald-100 shadow-sm rounded-lg h-full overflow-hidden">
                    <AIPurchasePreview data={extractedData} onConfirm={handleConfirmAI} onCancel={() => setMode('upload')} />
                </div>
            )}
        </div>
    );
};

export default PurchaseEntry;
