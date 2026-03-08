import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';
import logo from '../../assets/gnlogo.png';

const Layout = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-[var(--light-green-bg)]">
            <Sidebar />
            <div className="flex flex-1 flex-col h-full overflow-hidden relative">
                <Navbar />

                <main className="flex-1 overflow-y-auto p-8 scrollbar-hide z-10 relative">
                    <Outlet />
                </main>

                {/* Watermark Overlay */}
                <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none opacity-[0.15] mix-blend-multiply">
                    <img src={logo} alt="Watermark" className="w-[600px]" />
                </div>
            </div>
        </div>
    );
};

export default Layout;
