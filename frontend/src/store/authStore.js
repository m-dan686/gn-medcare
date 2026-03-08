import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
    persist(
        (set) => ({
            // Mock users with roles and branch assignments
            users: [
                {
                    id: 1,
                    name: 'Admin',
                    role: 'ADMIN',
                    branchId: null, // Admin can access all branches
                    email: 'admin@gnmedcare.com'
                },
                {
                    id: 2,
                    name: 'Dr. Rajesh Kumar',
                    role: 'BRANCH_MANAGER',
                    branchId: 'BR001',
                    email: 'rajesh@gnmedcare.com'
                },
                {
                    id: 3,
                    name: 'Ms. Priya Sharma',
                    role: 'BRANCH_MANAGER',
                    branchId: 'BR002',
                    email: 'priya@gnmedcare.com'
                },
                {
                    id: 4,
                    name: 'Mr. Arun Patel',
                    role: 'BRANCH_MANAGER',
                    branchId: 'BR003',
                    email: 'arun@gnmedcare.com'
                },
                {
                    id: 5,
                    name: 'Cashier 1',
                    role: 'CASHIER',
                    branchId: 'BR001',
                    email: 'cashier1@gnmedcare.com'
                },
            ],

            // Current logged-in user (default to Admin for demo)
            user: {
                id: 1,
                name: 'Admin',
                role: 'ADMIN',
                branchId: null,
                email: 'admin@gnmedcare.com'
            },

            token: 'mock-token',

            // Login function
            login: (email, password) => set((state) => {
                // Mock authentication - find user by email
                const user = state.users.find(u => u.email === email);
                if (user) {
                    return {
                        user,
                        token: `mock-jwt-token-${user.id}`
                    };
                }
                return state;
            }),

            // Logout function
            logout: () => set({ user: null, token: null }),

            // Check if user has admin access
            isAdmin: () => {
                const state = useAuthStore.getState();
                return state.user?.role === 'ADMIN';
            },

            // Check if user can access specific branch
            canAccessBranch: (branchId) => {
                const state = useAuthStore.getState();
                const { user } = state;
                if (!user) return false;
                if (user.role === 'ADMIN') return true;
                return user.branchId === branchId;
            },

            // Get user's accessible branches
            getAccessibleBranches: () => {
                const state = useAuthStore.getState();
                const { user } = state;
                if (!user) return [];
                if (user.role === 'ADMIN') return null; // null means all branches
                return [user.branchId];
            }
        }),
        {
            name: 'auth-storage',
        }
    )
);

export default useAuthStore;
