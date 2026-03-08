import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useBranchStore = create(
    persist(
        (set, get) => ({
            // Branch Data
            branches: [
                {
                    id: 'BR001',
                    name: 'GN Medcare - Main Branch',
                    address: '123 Medical Street, Healthcare City',
                    phone: '+91 98765 43210',
                    manager: 'Dr. Rajesh Kumar',
                    status: 'active'
                },
                {
                    id: 'BR002',
                    name: 'GN Medcare - Anna Nagar',
                    address: '456 Anna Nagar, Chennai',
                    phone: '+91 98765 43211',
                    manager: 'Ms. Priya Sharma',
                    status: 'active'
                },
                {
                    id: 'BR003',
                    name: 'GN Medcare - Velachery',
                    address: '789 Velachery Main Road, Chennai',
                    phone: '+91 98765 43212',
                    manager: 'Mr. Arun Patel',
                    status: 'active'
                },
            ],

            // Selected Branch
            selectedBranch: 'BR001',

            // View Mode (for admin)
            viewMode: 'single', // 'single' or 'all'

            // Actions
            setBranch: (branchId) => set({ selectedBranch: branchId }),

            setViewMode: (mode) => set({ viewMode: mode }),

            getBranchById: (branchId) => {
                return get().branches.find(b => b.id === branchId);
            },

            getActiveBranches: () => {
                return get().branches.filter(b => b.status === 'active');
            },

            addBranch: (branch) => set((state) => ({
                branches: [...state.branches, {
                    ...branch,
                    id: `BR${String(state.branches.length + 1).padStart(3, '0')}`,
                    status: 'active'
                }]
            })),

            updateBranch: (branchId, updates) => set((state) => ({
                branches: state.branches.map(b =>
                    b.id === branchId ? { ...b, ...updates } : b
                )
            })),

            deactivateBranch: (branchId) => set((state) => ({
                branches: state.branches.map(b =>
                    b.id === branchId ? { ...b, status: 'inactive' } : b
                )
            })),

            // Get branch statistics
            getBranchStats: (branchId) => {
                // This will be populated by other stores
                return {
                    branchId,
                    totalSales: 0,
                    totalPurchases: 0,
                    stockValue: 0,
                    customerCount: 0,
                    lowStockCount: 0,
                    expiryAlerts: 0
                };
            }
        }),
        {
            name: 'branch-storage',
        }
    )
);

export default useBranchStore;
