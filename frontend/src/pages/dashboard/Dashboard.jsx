import React from 'react';
import {
    TrendingUp,
    Users,
    ShoppingCart,
    AlertCircle,
    DollarSign,
    Box,
    Activity,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line
} from 'recharts';

// Use mock data locally for dashboard visuals
const data = [
    { name: 'Jan', sales: 4000, profit: 2400 },
    { name: 'Feb', sales: 3000, profit: 1398 },
    { name: 'Mar', sales: 2000, profit: 9800 },
    { name: 'Apr', sales: 2780, profit: 3908 },
    { name: 'May', sales: 1890, profit: 4800 },
    { name: 'Jun', sales: 2390, profit: 3800 },
];

const StatCard = ({ title, value, icon: Icon, color, subtext, trend }) => (
    <div className="bg-white p-6 rounded-xl border border-[var(--border-soft)] shadow-sm hover:shadow-md transition-shadow card-hover group">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-[var(--text-light)] text-sm font-bold uppercase tracking-wide mb-1 opacity-80">{title}</p>
                <h3 className="text-2xl font-bold text-[var(--text-dark)] font-heading">
                    {value}
                </h3>
            </div>
            <div className={`p-3 rounded-lg ${color} bg-opacity-10 group-hover:bg-opacity-20 transition-all`}>
                <Icon className={`w-6 h-6 text-[var(--primary-green)]`} />
            </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
            {trend === 'up' ? (
                <span className="text-[var(--primary-green)] flex items-center font-semibold">
                    <ArrowUpRight className="w-4 h-4 mr-1" /> +12.5%
                </span>
            ) : (
                <span className="text-[var(--danger-red)] flex items-center font-semibold">
                    <ArrowDownRight className="w-4 h-4 mr-1" /> -2.4%
                </span>
            )}
            <span className="text-[var(--text-light)] ml-2">vs last month</span>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-[var(--primary-green)] tracking-tight font-heading">Dashboard</h1>
                <p className="text-[var(--text-light)] font-medium">Welcome back, Admin. Here's what's happening today.</p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value="₹ 12,54,200"
                    icon={DollarSign}
                    color="bg-green-100"
                    trend="up"
                />
                <StatCard
                    title="Active Orders"
                    value="45"
                    icon={ShoppingCart}
                    color="bg-[var(--soft-yellow-bg)]"
                    trend="up"
                />
                <StatCard
                    title="Total Patients"
                    value="1,203"
                    icon={Users}
                    color="bg-blue-50"
                    trend="down"
                />
                <StatCard
                    title="Low Stock Items"
                    value="12"
                    icon={AlertCircle}
                    color="bg-red-50"
                    trend="down"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-[var(--border-soft)] shadow-sm card-hover">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-[var(--text-dark)] flex items-center gap-2">
                            <Activity className="w-5 h-5 text-[var(--primary-green)]" /> Sales Overview
                        </h3>
                        <select className="text-sm border-gray-200 rounded-lg text-[var(--text-light)] focus:ring-[var(--primary-green)]">
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6F2EA" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#5F6F73' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5F6F73' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    cursor={{ fill: '#F4FBF6' }}
                                />
                                <Bar dataKey="sales" fill="var(--primary-green)" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-[var(--border-soft)] shadow-sm card-hover">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-[var(--text-dark)] flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-[var(--accent-green)]" /> Profit Trends
                        </h3>
                        <button className="text-sm text-[var(--primary-green)] font-medium hover:underline">View Report</button>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6F2EA" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#5F6F73' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5F6F73' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="profit"
                                    stroke="var(--premium-yellow)"
                                    strokeWidth={3}
                                    dot={{ fill: 'var(--premium-yellow)', strokeWidth: 2, r: 4, stroke: '#fff' }}
                                    activeDot={{ r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Recent Activity / Stock Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-[var(--border-soft)] shadow-sm">
                    <h3 className="font-bold text-[var(--text-dark)] mb-4">Recent Transactions</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-[var(--text-light)] bg-[var(--light-green-bg)] uppercase text-xs font-semibold">
                                <tr>
                                    <th className="px-4 py-3 rounded-l-lg">ID</th>
                                    <th className="px-4 py-3">Customer</th>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Amount</th>
                                    <th className="px-4 py-3 rounded-r-lg">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border-soft)]">
                                {[1, 2, 3].map(i => (
                                    <tr key={i} className="hover:bg-[var(--light-green-bg)] transition-colors">
                                        <td className="px-4 py-3 font-medium text-[var(--primary-green)]">#INV-00{i}</td>
                                        <td className="px-4 py-3">Walk-in Customer</td>
                                        <td className="px-4 py-3 text-[var(--text-light)]">Today, 10:45 AM</td>
                                        <td className="px-4 py-3 font-bold">₹ 450.00</td>
                                        <td className="px-4 py-3"><span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">Paid</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-[var(--soft-yellow-bg)] p-6 rounded-xl border border-yellow-100">
                    <h3 className="font-bold text-[var(--text-dark)] mb-4 flex items-center md:text-lg">
                        <AlertCircle className="w-5 h-5 text-[var(--premium-yellow)] mr-2" /> Expiry Alerts
                    </h3>
                    <div className="space-y-3">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-white p-3 rounded-lg shadow-sm border border-yellow-200 flex justify-between items-center hover:scale-102 transition-transform cursor-pointer">
                                <div>
                                    <p className="font-bold text-sm text-[var(--text-dark)]">Paracetamol 500mg</p>
                                    <p className="text-xs text-[var(--danger-red)] font-medium">Expires in 15 days</p>
                                </div>
                                <span className="text-xs font-bold bg-red-100 text-red-600 px-2 py-1 rounded">Batch A45</span>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 bg-[var(--premium-yellow)] text-[var(--text-dark)] font-bold rounded-lg text-sm hover:opacity-90 transition-opacity">
                        View All Alerts
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
