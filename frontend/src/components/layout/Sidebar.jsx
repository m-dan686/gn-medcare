import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Box,
    ShoppingCart,
    FileText,
    CreditCard,
    Settings,
    Users,
    Activity,
    Building2
} from 'lucide-react';

import logo from '../../assets/gnlogo.png';

const Sidebar = () => {
    // Mapping legacy ERP structure to Modern SaaS Sidebar
    const navItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard, openInNewTab: false },
        { name: 'Admin Overview', path: '/admin', icon: Building2, openInNewTab: false },
        { name: 'Inventory', path: '/inventory', icon: Box, openInNewTab: false },
        { name: 'Sales', path: '/sales/fullscreen', icon: ShoppingCart, openInNewTab: true },
        { name: 'Saved Sales', path: '/sales/saved', icon: FileText, openInNewTab: false },
        { name: 'Purchase', path: '/purchase/fullscreen', icon: FileText, openInNewTab: true },
        { name: 'Saved Purchases', path: '/purchase/saved', icon: Box, openInNewTab: false },
        { name: 'Accounts', path: '/accounts', icon: CreditCard, openInNewTab: false },
        { name: 'Reports', path: '/reports', icon: Activity, openInNewTab: false },
        { name: 'Master', path: '/master', icon: Settings, openInNewTab: false },
        { name: 'CRM', path: '/customers', icon: Users, openInNewTab: false },
    ];

    const handleNavClick = (e, item) => {
        if (item.openInNewTab) {
            e.preventDefault();
            const newWindow = window.open(item.path, '_blank');
            // Request fullscreen after a short delay (browser security requires user interaction)
            if (newWindow) {
                newWindow.addEventListener('load', () => {
                    setTimeout(() => {
                        if (newWindow.document.documentElement.requestFullscreen) {
                            newWindow.document.documentElement.requestFullscreen().catch(err => {
                                console.log('Fullscreen request failed:', err);
                            });
                        }
                    }, 100);
                });
            }
        }
    };

    return (
        <div className="sidebar flex h-screen w-72 flex-col shadow-md z-20 font-sans">
            {/* Logo Section */}
            <div className="flex h-20 items-center px-6 border-b border-[var(--border-soft)] bg-[var(--soft-yellow-bg)]">
                <img src={logo} alt="GN Medcare Logo" className="h-10 w-auto mr-3" />
                <div>
                    <h1 className="text-xl font-bold text-[var(--primary-green)] tracking-tight font-heading">GN Medcare</h1>
                    <p className="text-[10px] text-[var(--accent-green)] font-semibold uppercase tracking-wider">Pharmacy ERP</p>
                </div>
            </div>

            {/* Navigation Section */}
            <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
                <p className="px-4 text-xs font-bold text-[var(--text-light)] uppercase tracking-wider mb-2 font-heading">Modules</p>
                {navItems.map((item) => (
                    item.openInNewTab ? (
                        // For items that open in new tab, use a button styled like NavLink
                        <button
                            key={item.name}
                            onClick={(e) => handleNavClick(e, item)}
                            className="sidebar-item flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 w-full text-left"
                        >
                            <item.icon className="mr-3 h-5 w-5 text-[var(--primary-green)]" />
                            {item.name}
                        </button>
                    ) : (
                        // For normal navigation items
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${isActive
                                    ? 'sidebar-item-active shadow-lg'
                                    : 'sidebar-item'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-[var(--primary-green)]' : 'text-[var(--primary-green)]'}`} />
                                    {item.name}
                                </>
                            )}
                        </NavLink>
                    )
                ))}
            </nav>

            {/* Admin Footer */}
            <div className="border-t border-[var(--border-soft)] p-4 bg-[var(--soft-yellow-bg)]">
                <div className="flex items-center bg-white p-3 rounded-xl shadow-sm border border-[var(--border-soft)]">
                    <div className="h-10 w-10 rounded-full bg-[var(--yellow-glow)] flex items-center justify-center text-[var(--primary-green)] font-bold border-2 border-[var(--primary-yellow)]">
                        A
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-bold text-[var(--text-dark)]">Admin</p>
                        <p className="text-xs text-[var(--accent-green)] font-medium flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
