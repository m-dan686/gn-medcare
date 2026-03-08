import { create } from 'zustand';
import { mockCustomers, mockDeliveries } from '../services/mockData';

const useCustomerStore = create((set) => ({
    customers: mockCustomers,
    deliveries: mockDeliveries,

    updateDeliveryStatus: (deliveryId, status) => set((state) => ({
        deliveries: state.deliveries.map(d =>
            d.id === deliveryId ? { ...d, status } : d
        )
    })),

    addCustomer: (customer) => set((state) => ({
        customers: [...state.customers, { ...customer, id: Date.now() }]
    })),

    updateCustomer: (id, updatedCustomer) => set((state) => ({
        customers: state.customers.map(c =>
            c.id === id ? { ...c, ...updatedCustomer } : c
        )
    })),

    deleteCustomer: (id) => set((state) => ({
        customers: state.customers.filter(c => c.id !== id)
    })),
}));

export default useCustomerStore;
