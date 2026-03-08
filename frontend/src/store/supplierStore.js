import { create } from 'zustand';
import { mockSuppliers } from '../services/mockData';

const useSupplierStore = create((set, get) => ({
    suppliers: mockSuppliers,

    addSupplier: (supplier) => set((state) => ({
        suppliers: [...state.suppliers, { ...supplier, id: Date.now() }]
    })),

    updateSupplier: (id, updatedSupplier) => set((state) => ({
        suppliers: state.suppliers.map(s =>
            s.id === id ? { ...s, ...updatedSupplier } : s
        )
    })),

    deleteSupplier: (id) => set((state) => ({
        suppliers: state.suppliers.filter(s => s.id !== id)
    })),

    // Search suppliers by name (for autocomplete)
    searchSuppliers: (query) => {
        const state = get();
        if (!query || query.length < 2) return [];
        return state.suppliers.filter(s =>
            s.name.toLowerCase().includes(query.toLowerCase())
        );
    },

    // Get supplier by code
    getSupplierByCode: (code) => {
        const state = get();
        return state.suppliers.find(s => s.code === code);
    },

    // Get supplier by name (exact match)
    getSupplierByName: (name) => {
        const state = get();
        return state.suppliers.find(s =>
            s.name.toLowerCase() === name.toLowerCase()
        );
    },
}));

export default useSupplierStore;
