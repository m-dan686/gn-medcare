import React from 'react';
import DashboardCard from './DashboardCard';
import { TrendingUp, ShoppingCart, Activity, AlertCircle, Wallet, Users } from 'lucide-react';

const MetricsCards = () => {
    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <DashboardCard
                title="Total Revenue"
                value="₹12.4L"
                icon={TrendingUp}
                trend={12.5}
                color="primary"
            />
            <DashboardCard
                title="Purchase Orders"
                value="148"
                icon={ShoppingCart}
                trend={-2.4}
                color="blue"
            />
            <DashboardCard
                title="Active Inventory"
                value="1,284"
                icon={Activity}
                trend={5.8}
                color="purple"
            />
            <DashboardCard
                title="Pending Alerts"
                value="12"
                icon={AlertCircle}
                trendLayout="hidden"
                color="red"
            />
        </div>
    );
};

export default MetricsCards;
