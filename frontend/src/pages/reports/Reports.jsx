import React, { useState, useMemo } from 'react';
import {
    BarChart3,
    Calendar,
    Download,
    FileText,
    TrendingUp,
    AlertTriangle,
    Search,
    Package,
    DollarSign,
    ShoppingCart,
    Users,
    Building2,
    ArrowLeft
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const BranchGallery = ({ onSelect }) => (
    <div className="min-h-screen bg-gray-50/50 p-8">
        <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-gray-900">Our Branches</h1>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto">Select a branch to view detailed reports, inventory status, and sales analytics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                {PHARMACY_BRANCHES.map((branch, index) => (
                    <div
                        key={branch.id}
                        onClick={() => onSelect(branch)}
                        className="group relative cursor-pointer"
                        style={{
                            animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                        }}
                    >
                        {/* 3D Card Container */}
                        <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-4 hover:shadow-2xl bg-white ring-1 ring-black/5">
                            {/* Gradient Background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${branch.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>

                            {/* Image Overlay */}
                            <div className="relative h-full w-full">
                                <img
                                    src={branch.imageUrl}
                                    alt={branch.name}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                        e.currentTarget.nextSibling.style.display = 'flex';
                                    }}
                                />

                                {/* Fallback Design */}
                                <div className="absolute inset-0 flex-col items-center justify-center p-6 text-center z-10 hidden bg-white/5" style={{ display: 'none' }}>
                                    <div className="p-5 bg-white/20 backdrop-blur-md rounded-full mb-6 shadow-inner border border-white/30 group-hover:scale-110 transition-transform duration-500">
                                        <Building2 className="w-12 h-12 text-white drop-shadow-md" />
                                    </div>

                                    <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-md tracking-wide">
                                        {branch.name}
                                    </h3>

                                    <div className="w-16 h-1.5 bg-white/50 rounded-full mt-4 group-hover:w-32 transition-all duration-500"></div>
                                </div>

                                {/* Dark Overlay on Hover */}
                                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                            </div>

                            {/* 3D Border Effect */}
                            <div className="absolute inset-0 border-[6px] border-transparent group-hover:border-white/20 rounded-3xl transition-all duration-300 pointer-events-none"></div>

                            {/* Shine Effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] pointer-events-none"></div>
                        </div>

                        {/* Branch Name Below Image */}
                        <div className="mt-6 text-center space-y-2">
                            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">{branch.name}</h3>
                            <p className="text-gray-500 font-medium bg-white px-4 py-1.5 rounded-full inline-block shadow-sm border border-gray-100">
                                {branch.address}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

// Image Imports
import edayarpalayamImg from '../../assets/branches/edayarpalayam.jpg';
import ramanathapuramImg from '../../assets/branches/RAMANATHAPURAM.jpeg';
import ganapathyImg from '../../assets/branches/ganapathy.png';
import ramnagarImg from '../../assets/branches/ramnagar.png';
import peelameduImg from '../../assets/branches/PEELAMEDU.jpeg';
import selvapuramImg from '../../assets/branches/selvapuram.jpg';
import avarampalayamImg from '../../assets/branches/avarampalayam.jpg';
import sowripalayamImg from '../../assets/branches/sowripalayam.jpg';

// Data Generator Helper
const getBranchData = (branchId) => {
    // Deterministic variations based on branch ID
    const seed = branchId || 1;

    const salesData = [
        { id: `INV-${seed}01`, date: '2026-02-15', customer: 'John Doe', paymentMode: 'Cash', total: 1000 + (seed * 250), items: 5 },
        { id: `INV-${seed}02`, date: '2026-02-15', customer: 'Jane Smith', paymentMode: 'Card', total: 3000 + (seed * 400), items: 8 },
        { id: `INV-${seed}03`, date: '2026-02-14', customer: 'Bob Wilson', paymentMode: 'UPI', total: 500 + (seed * 350), items: 3 },
        { id: `INV-${seed}04`, date: '2026-02-14', customer: 'Alice Brown', paymentMode: 'Cash', total: 2100 - (seed * 100), items: 6 },
        { id: `INV-${seed}05`, date: '2026-02-13', customer: 'Charlie Davis', paymentMode: 'Card', total: 1500 + (seed * 250), items: 4 },
        { id: `INV-${seed}06`, date: '2026-02-13', customer: 'Diana Evans', paymentMode: 'UPI', total: 800 + (seed * 120), items: 2 },
        { id: `INV-${seed}07`, date: '2026-02-12', customer: 'Frank Miller', paymentMode: 'Cash', total: 3000 + (seed * 200), items: 9 },
        { id: `INV-${seed}08`, date: '2026-02-12', customer: 'Grace Lee', paymentMode: 'Card', total: 1580 - (seed * 50), items: 5 },
        { id: `INV-${seed}09`, date: '2026-02-11', customer: 'Henry Taylor', paymentMode: 'UPI', total: 2000 + (seed * 450), items: 7 },
        { id: `INV-${seed}10`, date: '2026-02-11', customer: 'Ivy Chen', paymentMode: 'Cash', total: 1100 + (seed * 50), items: 3 },
    ];

    const purchaseData = [
        { id: `PUR-${seed}01`, date: '2026-02-10', supplier: 'Global Pharma Ltd', amount: 40000 + (seed * 5000), status: 'Received', items: 25 },
        { id: `PUR-${seed}02`, date: '2026-02-08', supplier: 'MedLife Distributors', amount: 30000 + (seed * 2500), status: 'Received', items: 18 },
        { id: `PUR-${seed}03`, date: '2026-02-05', supplier: 'Sun Pharma', amount: 25000 + (seed * 3000), status: seed % 2 === 0 ? 'Received' : 'Pending', items: 15 },
        { id: `PUR-${seed}04`, date: '2026-02-03', supplier: 'Cipla Healthcare', amount: 50000 + (seed * 1200), status: 'Received', items: 30 },
        { id: `PUR-${seed}05`, date: '2026-02-01', supplier: 'Dr Reddy\'s', amount: 15000 + (seed * 4800), status: 'Received', items: 12 },
    ];

    const expiryData = [
        { id: 1, name: 'PARACETAMOL 500MG', batch: `B-${seed}01`, expiry: '2026-03-15', manufacturer: 'Cipla Ltd', stock: 40 + seed, daysLeft: 26 },
        { id: 2, name: 'AZITHROMYCIN 500MG', batch: `B-${seed}02`, expiry: '2026-04-20', manufacturer: 'Sun Pharma', stock: 20 + seed, daysLeft: 62 },
        { id: 3, name: 'CETIRIZINE 10MG', batch: `B-${seed}04`, expiry: '2026-03-30', manufacturer: 'Dr Reddy\'s', stock: 30 + seed, daysLeft: 41 },
    ];

    const inventoryData = [
        { id: 1, name: 'PARACETAMOL 500MG', category: 'Analgesic', stock: 200 + (seed * 10), reorderLevel: 100, value: 5000 + (seed * 1000), status: 'In Stock' },
        { id: 2, name: 'AZITHROMYCIN 500MG', category: 'Antibiotic', stock: 80 + seed, reorderLevel: 50, value: 9000 + (seed * 200), status: 'In Stock' },
        { id: 3, name: 'AMOXICILLIN 250MG', category: 'Antibiotic', stock: 30 + seed, reorderLevel: 50, value: 2000 + (seed * 50), status: (30 + seed) < 50 ? 'Low Stock' : 'In Stock' },
    ];

    return { salesData, purchaseData, expiryData, inventoryData };
};

// Branch data with images
const PHARMACY_BRANCHES = [
    {
        id: 1,
        name: 'Edayarpalayam',
        address: 'Edayarpalayam, Coimbatore',
        gradient: 'from-yellow-400 via-orange-400 to-amber-500',
        imageUrl: edayarpalayamImg
    },
    {
        id: 2,
        name: 'Ramanathapuram',
        address: 'Ramanathapuram, Coimbatore',
        gradient: 'from-green-400 via-emerald-400 to-teal-500',
        imageUrl: ramanathapuramImg
    },
    {
        id: 3,
        name: 'Ganapathy',
        address: 'Ganapathy, Coimbatore',
        gradient: 'from-blue-400 via-indigo-400 to-purple-500',
        imageUrl: ganapathyImg
    },
    {
        id: 4,
        name: 'Ramnagar',
        address: 'Ramnagar, Coimbatore',
        gradient: 'from-pink-400 via-rose-400 to-red-500',
        imageUrl: ramnagarImg
    },
    {
        id: 5,
        name: 'Peelamedu',
        address: 'Peelamedu, Coimbatore',
        gradient: 'from-cyan-400 via-sky-400 to-blue-500',
        imageUrl: peelameduImg
    },
    {
        id: 6,
        name: 'Selvapuram',
        address: 'Selvapuram, Coimbatore',
        gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
        imageUrl: selvapuramImg
    },
    {
        id: 7,
        name: 'Avarampalayam',
        address: 'Avarampalayam, Coimbatore',
        gradient: 'from-lime-500 via-green-500 to-emerald-600',
        imageUrl: avarampalayamImg
    },
    {
        id: 8,
        name: 'Sowripalayam',
        address: 'Sowripalayam, Coimbatore',
        gradient: 'from-rose-500 via-pink-500 to-red-600',
        imageUrl: sowripalayamImg
    },
];

const Reports = () => {

    // State for Branch Navigation
    const [selectedBranch, setSelectedBranch] = useState(null);
    const [activeTab, setActiveTab] = useState('sales');
    const [dateRange, setDateRange] = useState({ start: '', end: '' });
    const [searchTerm, setSearchTerm] = useState('');

    // Branch Specific Data
    const branchData = useMemo(() => {
        return getBranchData(selectedBranch?.id);
    }, [selectedBranch]);

    // Filter sales data
    const filteredSales = useMemo(() => {
        return branchData.salesData.filter(s => {
            const matchesSearch = s.customer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                s.id?.toLowerCase().includes(searchTerm.toLowerCase());
            if (dateRange.start && dateRange.end) {
                return matchesSearch && (s.date >= dateRange.start && s.date <= dateRange.end);
            }
            return matchesSearch;
        });
    }, [searchTerm, dateRange, branchData]);

    // Calculate statistics
    const stats = useMemo(() => {
        const totalSales = filteredSales.reduce((acc, s) => acc + s.total, 0);
        const totalPurchase = branchData.purchaseData.reduce((acc, p) => acc + p.amount, 0);
        const gstCollected = totalSales * 0.12; // Assuming 12% GST
        const estimatedProfit = totalSales - (totalPurchase * 0.6); // Rough estimate

        return {
            totalSales,
            totalPurchase,
            gstCollected,
            estimatedProfit,
            totalOrders: filteredSales.length,
            expiringItems: branchData.expiryData.filter(e => e.daysLeft <= 60).length,
            lowStockItems: branchData.inventoryData.filter(i => i.status === 'Low Stock').length
        };
    }, [filteredSales, branchData]);

    const StatCard = ({ title, value, icon: Icon, color, subtitle }) => (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
                    {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
                </div>
                <div className={`p-3 rounded-lg ${color}`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
            </div>
        </div>
    );

    const handleExport = (type) => {
        if (type === 'CSV') {
            alert('Exporting CSV...');
            return;
        }

        const doc = new jsPDF();
        const timestamp = new Date().toLocaleString();

        // Header
        doc.setFontSize(20);
        doc.setTextColor(27, 94, 32); // primary-green
        doc.text(`${selectedBranch.name} - ${activeTab.toUpperCase()} REPORT`, 14, 22);

        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Generated on: ${timestamp}`, 14, 30);
        doc.text(`Address: ${selectedBranch.address}`, 14, 35);

        let tableData = [];
        let tableHeaders = [];

        if (activeTab === 'sales') {
            tableHeaders = [['Date', 'Invoice ID', 'Customer', 'Payment', 'Items', 'Amount']];
            tableData = filteredSales.map(s => [s.date, s.id, s.customer, s.paymentMode, s.items, `RS ${s.total}`]);
        } else if (activeTab === 'purchase') {
            tableHeaders = [['Date', 'Purchase ID', 'Supplier', 'Items', 'Status', 'Amount']];
            tableData = branchData.purchaseData.map(p => [p.date, p.id, p.supplier, p.items, p.status, `RS ${p.amount}`]);
        } else if (activeTab === 'inventory') {
            tableHeaders = [['Product Name', 'Category', 'Stock', 'Reorder', 'Status', 'Value']];
            tableData = branchData.inventoryData.map(i => [i.name, i.category, i.stock, i.reorderLevel, i.status, `RS ${i.value}`]);
        } else if (activeTab === 'expiry') {
            tableHeaders = [['Product', 'Batch', 'Expiry', 'Manufacturer', 'Days Left', 'Stock']];
            tableData = branchData.expiryData.map(e => [e.name, e.batch, e.expiry, e.manufacturer, `${e.daysLeft} days`, e.stock]);
        }

        autoTable(doc, {
            head: tableHeaders,
            body: tableData,
            startY: 45,
            theme: 'striped',
            headStyles: { fillStyle: [27, 94, 32] },
            styles: { fontSize: 8 }
        });

        doc.save(`${selectedBranch.name.toLowerCase()}_${activeTab}_report.pdf`);
    };

    const getExpiryBadgeColor = (daysLeft) => {
        if (daysLeft <= 30) return 'bg-red-100 text-red-700 border-red-200';
        if (daysLeft <= 60) return 'bg-orange-100 text-orange-700 border-orange-200';
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    };

    // If no branch is selected, show the Gallery
    if (!selectedBranch) {
        return <BranchGallery onSelect={setSelectedBranch} />;
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-300 p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <button
                        onClick={() => setSelectedBranch(null)}
                        className="flex items-center gap-2 text-gray-500 hover:text-green-600 transition-colors mb-2 group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Branches
                    </button>
                    <h1 className="text-3xl font-bold text-gray-900">{selectedBranch.name} Reports</h1>
                    <p className="text-gray-500 mt-1">Detailed analytics for {selectedBranch.name} Branch</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => handleExport('CSV')}
                        className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                        <FileText className="w-4 h-4" /> Export CSV
                    </button>
                    <button
                        onClick={() => handleExport('PDF')}
                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors shadow-sm"
                    >
                        <Download className="w-4 h-4" /> Download PDF
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Total Sales"
                    value={`₹${stats.totalSales.toLocaleString()}`}
                    icon={TrendingUp}
                    color="bg-green-500"
                    subtitle={`${stats.totalOrders} orders`}
                />
                <StatCard
                    title="Total Purchase"
                    value={`₹${stats.totalPurchase.toLocaleString()}`}
                    icon={ShoppingCart}
                    color="bg-blue-500"
                    subtitle={`${branchData.purchaseData.length} purchases`}
                />
                <StatCard
                    title="GST Collected"
                    value={`₹${Math.round(stats.gstCollected).toLocaleString()}`}
                    icon={DollarSign}
                    color="bg-purple-500"
                    subtitle="12% average"
                />
                <StatCard
                    title="Est. Profit"
                    value={`₹${Math.round(stats.estimatedProfit).toLocaleString()}`}
                    icon={BarChart3}
                    color="bg-orange-500"
                    subtitle="This month"
                />
            </div>

            {/* Main Content Area */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm min-h-[500px]">
                {/* Tabs & Controls */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 p-4 gap-4">
                    <div className="flex gap-2 overflow-x-auto w-full md:w-auto">
                        {[
                            { id: 'sales', label: 'Sales Report', icon: TrendingUp },
                            { id: 'purchase', label: 'Purchase Report', icon: ShoppingCart },
                            { id: 'inventory', label: 'Inventory Report', icon: Package },
                            { id: 'expiry', label: 'Expiry Report', icon: AlertTriangle }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap ${activeTab === tab.id
                                    ? 'bg-green-600 text-white shadow-md'
                                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                                    }`}
                            >
                                <tab.icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Filters */}
                    <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full md:w-auto">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-full md:w-48 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <input
                            type="date"
                            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            value={dateRange.start}
                            onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                        />
                        <span className="text-gray-400 self-center">to</span>
                        <input
                            type="date"
                            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            value={dateRange.end}
                            onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                        />
                    </div>
                </div>

                {/* Tab Panels */}
                <div className="p-0">
                    {/* SALES REPORT */}
                    {activeTab === 'sales' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                                    <tr>
                                        <th className="px-6 py-3 font-semibold">Date</th>
                                        <th className="px-6 py-3 font-semibold">Invoice ID</th>
                                        <th className="px-6 py-3 font-semibold">Customer</th>
                                        <th className="px-6 py-3 font-semibold">Payment Mode</th>
                                        <th className="px-6 py-3 font-semibold text-center">Items</th>
                                        <th className="px-6 py-3 font-semibold text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredSales.length > 0 ? filteredSales.map((sale) => (
                                        <tr key={sale.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 text-gray-600">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4 text-gray-400" />
                                                    {sale.date}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-gray-500">{sale.id}</td>
                                            <td className="px-6 py-4 font-medium text-gray-900">{sale.customer}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${sale.paymentMode === 'Cash' ? 'bg-green-100 text-green-700' :
                                                    sale.paymentMode === 'Card' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-purple-100 text-purple-700'
                                                    }`}>
                                                    {sale.paymentMode}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center text-gray-600">{sale.items}</td>
                                            <td className="px-6 py-4 font-bold text-gray-900 text-right">₹{sale.total.toLocaleString()}</td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="6" className="p-12 text-center text-gray-400">
                                                <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                                <p className="font-medium">No sales found for the selected criteria</p>
                                                <p className="text-sm mt-1">Try adjusting your filters</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* PURCHASE REPORT */}
                    {activeTab === 'purchase' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                                    <tr>
                                        <th className="px-6 py-3 font-semibold">Date</th>
                                        <th className="px-6 py-3 font-semibold">Purchase ID</th>
                                        <th className="px-6 py-3 font-semibold">Supplier</th>
                                        <th className="px-6 py-3 font-semibold text-center">Items</th>
                                        <th className="px-6 py-3 font-semibold">Status</th>
                                        <th className="px-6 py-3 font-semibold text-right">Total Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {branchData.purchaseData.map((pur) => (
                                        <tr key={pur.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 text-gray-600">{pur.date}</td>
                                            <td className="px-6 py-4 font-mono text-gray-500">{pur.id}</td>
                                            <td className="px-6 py-4 font-medium text-gray-900">{pur.supplier}</td>
                                            <td className="px-6 py-4 text-center text-gray-600">{pur.items}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${pur.status === 'Received'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {pur.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 font-bold text-gray-900 text-right">₹{pur.amount.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* INVENTORY REPORT */}
                    {activeTab === 'inventory' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                                    <tr>
                                        <th className="px-6 py-3 font-semibold">Product Name</th>
                                        <th className="px-6 py-3 font-semibold">Category</th>
                                        <th className="px-6 py-3 font-semibold text-center">Current Stock</th>
                                        <th className="px-6 py-3 font-semibold text-center">Reorder Level</th>
                                        <th className="px-6 py-3 font-semibold">Status</th>
                                        <th className="px-6 py-3 font-semibold text-right">Stock Value</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {branchData.inventoryData.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                            <td className="px-6 py-4 text-gray-600">{item.category}</td>
                                            <td className="px-6 py-4 text-center font-semibold text-gray-900">{item.stock}</td>
                                            <td className="px-6 py-4 text-center text-gray-600">{item.reorderLevel}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === 'In Stock'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 font-bold text-gray-900 text-right">₹{item.value.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* EXPIRY REPORT */}
                    {activeTab === 'expiry' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                                    <tr>
                                        <th className="px-6 py-3 font-semibold">Product Name</th>
                                        <th className="px-6 py-3 font-semibold">Batch No</th>
                                        <th className="px-6 py-3 font-semibold">Expiry Date</th>
                                        <th className="px-6 py-3 font-semibold">Manufacturer</th>
                                        <th className="px-6 py-3 font-semibold text-center">Days Left</th>
                                        <th className="px-6 py-3 font-semibold text-right">Stock Left</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {branchData.expiryData.map((prod) => (
                                        <tr key={prod.id} className="hover:bg-red-50/30 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{prod.name}</td>
                                            <td className="px-6 py-4 font-mono text-gray-500">{prod.batch}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 text-red-600 font-semibold">
                                                    <AlertTriangle className="w-4 h-4" />
                                                    {prod.expiry}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">{prod.manufacturer}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getExpiryBadgeColor(prod.daysLeft)}`}>
                                                    {prod.daysLeft} days
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 font-bold text-gray-900 text-right">{prod.stock} units</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>


            {/* Summary Footer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-green-500 rounded-lg">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-semibold text-gray-900">Customer Insights</h3>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
                    <p className="text-sm text-gray-600 mt-1">Total transactions</p>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-orange-500 rounded-lg">
                            <AlertTriangle className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-semibold text-gray-900">Expiring Soon</h3>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{stats.expiringItems}</p>
                    <p className="text-sm text-gray-600 mt-1">Items expiring in 60 days</p>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-red-500 rounded-lg">
                            <Package className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-semibold text-gray-900">Low Stock Alert</h3>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{stats.lowStockItems}</p>
                    <p className="text-sm text-gray-600 mt-1">Items need reordering</p>
                </div>
            </div>
        </div>
    );
};

export default Reports;
