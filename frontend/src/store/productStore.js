import { create } from 'zustand';
import { mockProducts } from '../services/mockData';

const useProductStore = create((set, get) => ({
    products: mockProducts,

    addProduct: (product) => set((state) => ({ products: [...state.products, { ...product, id: Date.now() }] })),

    updateProduct: (id, updatedProduct) => set((state) => ({
        products: state.products.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p)),
    })),

    deleteProduct: (id) => set((state) => ({ products: state.products.filter((p) => p.id !== id) })),

    // NEW: Deduct stock from Sales Entry
    deductStock: (soldItems) => set((state) => {
        const updatedProducts = [...state.products];
        soldItems.forEach(item => {
            const index = updatedProducts.findIndex(p => 
                p.name.toLowerCase() === item.name.toLowerCase() && 
                p.batch === item.batch
            );
            if (index > -1) {
                updatedProducts[index] = {
                    ...updatedProducts[index],
                    stock: Math.max(0, updatedProducts[index].stock - item.quantity)
                };
            }
        });
        return { products: updatedProducts };
    }),

    // NEW: Get last known details for auto-fill in Purchase
    getLastPurchaseDetails: (productName) => {
        const state = get();
        // Find product with same name, ideally sorted by latest (mock doesn't have purchase date, so taking first found)
        const product = state.products.find(p => p.name.toLowerCase() === productName.toLowerCase());
        return product ? {
            mrp: product.mrp,
            rate: product.rate,
            purRate: product.purRate || 0,
            packing: product.packing || '',
            mfr: product.mfr || '',
            gst: product.gst || 0
        } : null;
    },

    // NEW: Add stock from Purchase Entry
    addStock: (newItems) => set((state) => {
        const updatedProducts = [...state.products];

        newItems.forEach(item => {
            // Check if product + batch exists
            const existingIndex = updatedProducts.findIndex(p =>
                p.name.toLowerCase() === item.name.toLowerCase() &&
                p.batch === item.batch
            );

            if (existingIndex > -1) {
                // Update existing batch
                updatedProducts[existingIndex] = {
                    ...updatedProducts[existingIndex],
                    stock: updatedProducts[existingIndex].stock + (item.qty + (item.free || 0)),
                    rate: item.salesRate || updatedProducts[existingIndex].rate, // Update selling price if changed
                    purRate: item.purRate
                };
            } else {
                // Add new product/batch entry
                updatedProducts.push({
                    id: Date.now() + Math.random(),
                    name: item.name,
                    batch: item.batch,
                    stock: item.qty + (item.free || 0),
                    expiry: item.expiry,
                    rate: item.salesRate || (item.mrp * 0.8), // Mock logic if salesRate missing
                    mrp: item.mrp,
                    purRate: item.purRate,
                    packing: item.packing,
                    gst: item.gst
                });
            }
        });

        return { products: updatedProducts };
    }),

    // NEW: Get all batches for a product for Sales
    getBatchesForProduct: (productName) => {
        const state = get();
        return state.products.filter(p => p.name.toLowerCase() === productName.toLowerCase());
    },

    // Search products by name (for autocomplete)
    searchProducts: (query) => {
        const state = get();
        if (!query || query.length < 2) return [];
        const uniqueNames = new Set();
        return state.products.filter(p => {
            const matches = p.name.toLowerCase().includes(query.toLowerCase());
            if (matches && !uniqueNames.has(p.name.toLowerCase())) {
                uniqueNames.add(p.name.toLowerCase());
                return true;
            }
            return false;
        });
    },

    // Get unique product names
    getUniqueProductNames: () => {
        const state = get();
        const uniqueNames = [...new Set(state.products.map(p => p.name))];
        return uniqueNames;
    },

    // Get batches for a specific product name
    getBatchSuggestions: (productName) => {
        const state = get();
        if (!productName) return [];
        return state.products
            .filter(p => p.name.toLowerCase() === productName.toLowerCase())
            .map(p => ({
                batch: p.batch,
                expiry: p.expiry,
                stock: p.stock,
                mrp: p.mrp,
                rate: p.rate,
                purRate: p.purRate,
                gst: p.gst,
                packing: p.packing,
                mfr: p.mfr
            }));
    },

    // Get batch details for auto-fill
    getBatchDetails: (productName, batchNo) => {
        const state = get();
        return state.products.find(p =>
            p.name.toLowerCase() === productName.toLowerCase() &&
            p.batch === batchNo
        );
    },
}));

export default useProductStore;
