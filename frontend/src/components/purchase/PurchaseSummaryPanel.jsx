import React from 'react';
import { Check, ArrowRight, Bell, Package, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const PurchaseSummaryPanel = () => {
    return (
        <div className="max-w-3xl mx-auto text-center space-y-8 py-12 animate-in zoom-in duration-500">
            <div className="relative inline-block">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <Check className="w-12 h-12 text-green-600" />
                </div>
                {/* Confetti or particles could go here */}
            </div>

            <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Inventory Updated Successfully!</h2>
                <p className="text-slate-500 text-lg">4 items have been added to stock. Automated system actions triggered.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="bg-white p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center mb-4 text-primary-600">
                        <Package className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-slate-800">Inventory</h4>
                    <p className="text-sm text-slate-500 mt-1">Stock levels updated instantly. Bin locations assigned.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center mb-4 text-orange-600">
                        <Bell className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-slate-800">Expiry Alert</h4>
                    <p className="text-sm text-slate-500 mt-1">1 item flagged for short expiry (less than 6 months).</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 text-blue-600">
                        <Calendar className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-slate-800">Payment Due</h4>
                    <p className="text-sm text-slate-500 mt-1">Reminder set for Mar 02, 2026 (30 Days credit).</p>
                </div>
            </div>

            <div className="pt-8">
                <Link to="/" className="inline-flex items-center text-primary-700 font-bold hover:underline">
                    Return to Dashboard <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
            </div>
        </div>
    );
};

export default PurchaseSummaryPanel;
