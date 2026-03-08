import React from 'react';
import { Bell, LogOut, User } from 'lucide-react';
import useAuthStore from '../../store/authStore';


const Navbar = () => {
    const { logout, user } = useAuthStore();

    return (
        <header className="flex h-20 w-full items-center justify-between bg-white px-8 shadow-soft z-10 relative">
            <div className="flex flex-col">
                <h2 className="text-2xl font-bold text-primary-800 tracking-tight">Gn Medcare Dashboard</h2>
                <span className="text-xs font-medium text-primary-400 tracking-wide uppercase">Intelligent Pharmacy Management System</span>
            </div>

            <div className="flex-1"></div>

            <div className="flex items-center space-x-6">
                <button className="relative p-2 text-slate-400 hover:text-primary-600 transition-colors">
                    <Bell className="h-6 w-6" />
                    <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-warning ring-2 ring-white"></span>
                </button>
                <div className="flex items-center space-x-4">
                    <div className="h-8 w-px bg-slate-100"></div>
                    <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-slate-700">{user?.name || 'Administrator'}</p>
                            <p className="text-xs text-slate-400">Head Pharmacist</p>
                        </div>
                        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors ring-2 ring-white shadow-sm">
                            <User className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
