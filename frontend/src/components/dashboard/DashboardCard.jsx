import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import clsx from 'clsx';

const DashboardCard = ({ title, value, icon: Icon, trend, trendLabel, color = 'blue' }) => {
    const isPositive = trend >= 0;

    const colorVariants = {
        primary: 'bg-primary-50 text-primary-600',
        green: 'bg-green-50 text-green-600',
        blue: 'bg-blue-50 text-blue-600',
        orange: 'bg-orange-50 text-orange-600',
        red: 'bg-red-50 text-red-600',
        purple: 'bg-purple-50 text-purple-600',
    };

    return (
        <div className="rounded-xl border border-border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">{title}</p>
                    <h3 className="mt-2 text-3xl font-bold text-slate-800">{value}</h3>
                </div>
                <div className={clsx("rounded-xl p-3", colorVariants[color])}>
                    <Icon className="h-6 w-6" />
                </div>
            </div>
            {trend !== undefined && (
                <div className="mt-4 flex items-center text-sm font-medium">
                    <span className={clsx("flex items-center rounded-full px-2 py-0.5 text-xs",
                        isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
                        {isPositive ? <ArrowUpRight className="mr-1 h-3 w-3" /> : <ArrowDownRight className="mr-1 h-3 w-3" />}
                        {Math.abs(trend)}%
                    </span>
                    <span className="ml-2 text-slate-400">{trendLabel || 'from last month'}</span>
                </div>
            )}
        </div>
    );
};

export default DashboardCard;
