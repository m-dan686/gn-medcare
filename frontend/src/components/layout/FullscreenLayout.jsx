import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Maximize2 } from 'lucide-react';
import logo from '../../assets/gnlogo.png';

const FullscreenLayout = ({ children, title }) => {
    const navigate = useNavigate();

    const handleClose = () => {
        window.close();
    };

    const handleFullscreen = () => {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Fullscreen request failed:', err);
            });
        }
    };

    useEffect(() => {
        // Add escape key listener to exit fullscreen
        const handleEscape = (e) => {
            if (e.key === 'Escape' && document.fullscreenElement) {
                document.exitFullscreen();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    return (
        <div className="flex flex-col h-screen bg-[var(--light-green-bg)] overflow-hidden">
            {/* Fullscreen Header */}
            <header className="flex items-center justify-between px-6 py-4 bg-white border-b-2 border-[var(--primary-green)] shadow-md z-50">
                <div className="flex items-center gap-4">
                    <img src={logo} alt="GN Medcare Logo" className="h-12 w-auto" />
                    <div>
                        <h1 className="text-2xl font-bold text-[var(--primary-green)] font-heading">
                            {title}
                        </h1>
                        <p className="text-xs text-[var(--accent-green)] font-semibold uppercase tracking-wider">
                            GN Medcare Pharmacy ERP
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Fullscreen Toggle Button */}
                    <button
                        onClick={handleFullscreen}
                        className="flex items-center gap-2 px-4 py-2 bg-[var(--soft-yellow-bg)] text-[var(--text-dark)] rounded-lg hover:bg-[var(--premium-yellow)] transition-all duration-200 border border-[var(--premium-yellow)] font-medium"
                        title="Enter Fullscreen (F11)"
                    >
                        <Maximize2 className="h-4 w-4" />
                        Fullscreen
                    </button>

                    {/* Close Button */}
                    <button
                        onClick={handleClose}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 font-medium"
                        title="Close Window"
                    >
                        <X className="h-4 w-4" />
                        Close
                    </button>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto p-6 relative">
                {children}

                {/* Watermark Overlay */}
                <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-[0.08] mix-blend-multiply">
                    <img src={logo} alt="Watermark" className="w-[700px]" />
                </div>
            </main>
        </div>
    );
};

export default FullscreenLayout;
