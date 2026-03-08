import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

// Eagerly load only critical components
import Layout from '../components/layout/Layout';

// Lazy load all page components for code-splitting
const Login = lazy(() => import('../pages/auth/Login'));
const Dashboard = lazy(() => import('../pages/dashboard/Dashboard'));
const SalesBilling = lazy(() => import('../pages/sales/SalesBilling'));
const PurchaseEntry = lazy(() => import('../pages/purchase/PurchaseEntry'));
const ProductList = lazy(() => import('../pages/products/ProductList'));
const CustomerList = lazy(() => import('../pages/customers/CustomerList'));
const InventoryList = lazy(() => import('../pages/inventory/InventoryList'));
const DeliveryTracking = lazy(() => import('../pages/delivery/DeliveryTracking'));
const Accounts = lazy(() => import('../pages/accounts/Accounts'));
const Master = lazy(() => import('../pages/master/Master'));
const Reports = lazy(() => import('../pages/reports/Reports'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const SavedSalesBills = lazy(() => import('../pages/sales/SavedSalesBills'));
const ViewSalesBill = lazy(() => import('../pages/sales/ViewSalesBill'));
const SavedPurchaseBills = lazy(() => import('../pages/purchase/SavedPurchaseBills'));
const ViewPurchaseBill = lazy(() => import('../pages/purchase/ViewPurchaseBill'));

// Lazy load fullscreen versions
const SalesBillingFullscreen = lazy(() => import('../pages/sales/SalesBillingFullscreen'));
const PurchaseEntryFullscreen = lazy(() => import('../pages/purchase/PurchaseEntryFullscreen'));

// Loading fallback component
const LoadingFallback = () => (
    <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
    </div>
);

const ProtectedRoute = ({ children }) => {
    const { user } = useAuthStore();
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

const AppRoutes = () => {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <Routes>
                <Route path="/login" element={<Login />} />

                {/* Fullscreen routes (no Layout wrapper) */}
                <Route path="/sales/fullscreen" element={<ProtectedRoute><SalesBillingFullscreen /></ProtectedRoute>} />
                <Route path="/purchase/fullscreen" element={<ProtectedRoute><PurchaseEntryFullscreen /></ProtectedRoute>} />

                {/* Regular routes with Layout */}
                <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                    <Route index element={<Dashboard />} />
                    <Route path="sales" element={<SalesBilling />} />
                    <Route path="sales/new" element={<SalesBilling />} />
                    <Route path="sales/saved" element={<SavedSalesBills />} />
                    <Route path="sales/bill/:id" element={<ViewSalesBill />} />
                    <Route path="purchase" element={<PurchaseEntry />} />
                    <Route path="purchase/new" element={<PurchaseEntry />} />
                    <Route path="purchase/saved" element={<SavedPurchaseBills />} />
                    <Route path="purchase/bill/:id" element={<ViewPurchaseBill />} />
                    <Route path="products" element={<ProductList />} />
                    <Route path="customers" element={<CustomerList />} />
                    <Route path="inventory" element={<InventoryList />} />
                    <Route path="delivery" element={<DeliveryTracking />} />
                    <Route path="reports" element={<Reports />} />
                    <Route path="accounts" element={<Accounts />} />
                    <Route path="master" element={<Master />} />
                    <Route path="admin" element={<AdminDashboard />} />
                </Route>
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
