import React from 'react';
import { Scan, AlertTriangle, Clock, ShieldAlert, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SmartFeatureCard = ({ title, description, icon: Icon, color, link, badge }) => (
    <Link to={link} className="group relative overflow-hidden rounded-xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
        <div className={`absolute top-0 right-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-${color}-50 bg-opacity-50 transition-transform group-hover:scale-110`}></div>

        <div className="relative z-10">
            <div className="mb-4 flex items-center justify-between">
                <div className={`rounded-lg bg-${color}-50 p-3 text-${color}-600`}>
                    <Icon className="h-6 w-6" />
                </div>
                {badge && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                        {badge}
                    </span>
                )}
            </div>

            <h3 className="text-lg font-bold text-slate-800">{title}</h3>
            <p className="mt-2 text-sm text-slate-500">{description}</p>

            <div className={`mt-4 flex items-center text-sm font-medium text-${color}-600 opacity-0 transition-opacity group-hover:opacity-100`}>
                Launch Tool <ArrowRight className="ml-1 h-4 w-4" />
            </div>
        </div>
    </Link>
);

const SmartFeatures = () => {
    return (
        <section className="mt-8">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Smart AI Center</h2>
                    <p className="text-sm text-slate-500">Intelligent tools to optimize your pharmacy operations</p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <SmartFeatureCard
                    title="AI Purchase Engine"
                    description="Upload bills and let AI extract products, batches, and expiry dates automatically."
                    icon={Scan}
                    color="primary"
                    link="/purchase"
                    badge="Core"
                />

                <SmartFeatureCard
                    title="Low Stock Monitor"
                    description="Predictive alerts for items running low based on sales velocity."
                    icon={AlertTriangle}
                    color="orange"
                    link="/inventory"
                    badge="4 Alerts"
                />

                <SmartFeatureCard
                    title="Expiry Intelligence"
                    description="Track near-expiry medicines and automate return requests."
                    icon={Clock}
                    color="red"
                    link="/inventory"
                    badge="12 Items"
                />

                <SmartFeatureCard
                    title="Credit Risk Monitor"
                    description="Analyze supplier payment terms and cash flow impact."
                    icon={ShieldAlert}
                    color="blue"
                    link="/reports"
                />
            </div>
        </section>
    );
};

export default SmartFeatures;
