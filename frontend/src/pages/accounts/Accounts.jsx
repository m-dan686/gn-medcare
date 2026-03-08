import React, { useState } from 'react';
import useAccountsStore from '../../store/accountsStore';
import {
    CreditCard,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Wallet,
    Landmark,
    Plus,
    CheckCircle,
    AlertCircle
} from 'lucide-react';

const Accounts = () => {
    const {
        receivables,
        payables,
        expenses,
        addExpense,
        recordPayment,
        getSummary
    } = useAccountsStore();

    const summary = getSummary();
    const [activeTab, setActiveTab] = useState('receivables');

    // Form States
    const [expenseForm, setExpenseForm] = useState({ category: 'Rent', description: '', amount: '', status: 'Paid' });
    const [paymentAmount, setPaymentAmount] = useState('');
    const [selectedId, setSelectedId] = useState(null);

    // Handlers
    const handleAddExpense = (e) => {
        e.preventDefault();
        if (!expenseForm.amount || !expenseForm.description) return;
        addExpense({
            category: expenseForm.category,
            description: expenseForm.description,
            amount: parseFloat(expenseForm.amount),
            status: expenseForm.status,
            date: new Date().toISOString().split('T')[0]
        });
        setExpenseForm({ category: 'Rent', description: '', amount: '', status: 'Paid' });
    };

    const handlePayment = (type, id, dueAmount) => {
        const amount = parseFloat(paymentAmount);
        if (!amount || amount > dueAmount) {
            alert("Invalid amount!");
            return;
        }
        recordPayment(type, id, amount);
        setPaymentAmount('');
        setSelectedId(null);
    };

    const SummaryCard = ({ title, value, icon: Icon, color, subtext }) => (
        <div className="bg-white p-6 rounded-xl border border-border shadow-sm flex items-start justify-between">
            <div>
                <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-slate-800">₹ {value.toLocaleString()}</h3>
                {subtext && <p className={`text-xs mt-1 ${color}`}>{subtext}</p>}
            </div>
            <div className={`p-3 rounded-lg ${color.replace('text-', 'bg-').replace('600', '50').replace('500', '50')}`}>
                <Icon className={`w-6 h-6 ${color}`} />
            </div>
        </div>
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header & Financial Summary */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Financial Accounts</h1>
                        <p className="text-slate-500">Overview of your pharmacy's financial health.</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-slate-500">Verified Cash Balance</p>
                        <p className="text-lg font-bold text-primary-700">₹ {summary.cashInHand.toLocaleString()}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <SummaryCard
                        title="Total Receivable"
                        value={summary.totalReceivable}
                        icon={TrendingDown}
                        color="text-orange-500"
                        subtext="Pending from Customers"
                    />
                    <SummaryCard
                        title="Total Payable"
                        value={summary.totalPayable}
                        icon={TrendingUp}
                        color="text-red-500"
                        subtext="Due to Suppliers"
                    />
                    <SummaryCard
                        title="Monthly Expenses"
                        value={summary.totalExpenses}
                        icon={Wallet}
                        color="text-purple-500"
                        subtext="Operational Costs"
                    />
                    <SummaryCard
                        title="Est. Monthly Profit"
                        value={summary.monthlyProfit}
                        icon={DollarSign}
                        color="text-emerald-600"
                        subtext="Based on Sales - Exp"
                    />
                </div>
            </div>

            {/* Tabs & Content */}
            <div className="bg-white border border-border rounded-xl shadow-sm min-h-[500px]">
                {/* Tab Navigation */}
                <div className="flex border-b border-border">
                    {['receivables', 'payables', 'expenses'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-4 text-sm font-medium capitalize border-b-2 transition-colors ${activeTab === tab
                                ? 'border-primary-600 text-primary-700 bg-primary-50/50'
                                : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="p-6">
                    {/* Receivables Tab */}
                    {activeTab === 'receivables' && (
                        <div className="space-y-4">
                            <h3 className="font-bold text-slate-700">Customer Pending Payments</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-slate-50 text-slate-500">
                                        <tr>
                                            <th className="px-4 py-3">Customer</th>
                                            <th className="px-4 py-3">Invoice</th>
                                            <th className="px-4 py-3">Date</th>
                                            <th className="px-4 py-3">Total</th>
                                            <th className="px-4 py-3">Paid</th>
                                            <th className="px-4 py-3">Due</th>
                                            <th className="px-4 py-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {receivables.map(r => (
                                            <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-4 py-3 font-medium text-slate-800">{r.customer}</td>
                                                <td className="px-4 py-3 text-slate-500">{r.invoice}</td>
                                                <td className="px-4 py-3 text-slate-500">{r.date}</td>
                                                <td className="px-4 py-3 font-medium">₹{r.amount}</td>
                                                <td className="px-4 py-3 text-green-600 font-medium">₹{r.paid}</td>
                                                <td className="px-4 py-3 font-bold text-orange-600">₹{r.due}</td>
                                                <td className="px-4 py-3">
                                                    {r.status === 'Paid' ? (
                                                        <span className="flex items-center text-green-600 font-bold text-xs"><CheckCircle className="w-3 h-3 mr-1" /> Paid</span>
                                                    ) : selectedId === r.id ? (
                                                        <div className="flex items-center gap-2">
                                                            <input
                                                                type="number"
                                                                className="w-20 border border-slate-300 rounded px-2 py-1 text-xs"
                                                                placeholder="Amt"
                                                                value={paymentAmount}
                                                                onChange={(e) => setPaymentAmount(e.target.value)}
                                                            />
                                                            <button
                                                                onClick={() => handlePayment('Receivable', r.id, r.due)}
                                                                className="bg-primary-600 text-white px-2 py-1 rounded text-xs hover:bg-primary-700"
                                                            >
                                                                Confirm
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <button
                                                            onClick={() => setSelectedId(r.id)}
                                                            className="text-primary-600 hover:bg-primary-50 px-3 py-1 rounded border border-primary-200 text-xs font-medium"
                                                        >
                                                            Record Pay
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Payables Tab */}
                    {activeTab === 'payables' && (
                        <div className="space-y-4">
                            <h3 className="font-bold text-slate-700">Supplier Pending Payments</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-slate-50 text-slate-500">
                                        <tr>
                                            <th className="px-4 py-3">Supplier</th>
                                            <th className="px-4 py-3">Invoice</th>
                                            <th className="px-4 py-3">Date</th>
                                            <th className="px-4 py-3">Total</th>
                                            <th className="px-4 py-3">Paid</th>
                                            <th className="px-4 py-3">Due</th>
                                            <th className="px-4 py-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {payables.map(p => (
                                            <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-4 py-3 font-medium text-slate-800">{p.supplier}</td>
                                                <td className="px-4 py-3 text-slate-500">{p.invoice}</td>
                                                <td className="px-4 py-3 text-slate-500">{p.date}</td>
                                                <td className="px-4 py-3 font-medium">₹{p.amount}</td>
                                                <td className="px-4 py-3 text-green-600 font-medium">₹{p.paid}</td>
                                                <td className="px-4 py-3 font-bold text-red-600">₹{p.due}</td>
                                                <td className="px-4 py-3">
                                                    {p.status === 'Paid' ? (
                                                        <span className="flex items-center text-green-600 font-bold text-xs"><CheckCircle className="w-3 h-3 mr-1" /> Paid</span>
                                                    ) : selectedId === p.id ? (
                                                        <div className="flex items-center gap-2">
                                                            <input
                                                                type="number"
                                                                className="w-20 border border-slate-300 rounded px-2 py-1 text-xs"
                                                                placeholder="Amt"
                                                                value={paymentAmount}
                                                                onChange={(e) => setPaymentAmount(e.target.value)}
                                                            />
                                                            <button
                                                                onClick={() => handlePayment('Payable', p.id, p.due)}
                                                                className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700"
                                                            >
                                                                Pay
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <button
                                                            onClick={() => setSelectedId(p.id)}
                                                            className="text-red-600 hover:bg-red-50 px-3 py-1 rounded border border-red-200 text-xs font-medium"
                                                        >
                                                            Pay Vendor
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Expenses Tab */}
                    {activeTab === 'expenses' && (
                        <div className="space-y-6">
                            {/* Add Expense Form */}
                            <div className="bg-slate-50 p-4 rounded-lg border border-border">
                                <h4 className="font-bold text-sm text-slate-700 mb-3 flex items-center"><Plus className="w-4 h-4 mr-2" /> Record New Expense</h4>
                                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                                    <select
                                        className="border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                                        value={expenseForm.category}
                                        onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                                    >
                                        <option>Rent</option>
                                        <option>Utilities</option>
                                        <option>Salary</option>
                                        <option>Maintenance</option>
                                        <option>Misc</option>
                                    </select>
                                    <input
                                        type="text"
                                        placeholder="Description..."
                                        className="col-span-2 border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                                        value={expenseForm.description}
                                        onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                                    />
                                    <input
                                        type="number"
                                        placeholder="Amount"
                                        className="border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                                        value={expenseForm.amount}
                                        onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                                    />
                                    <button
                                        onClick={handleAddExpense}
                                        className="bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm"
                                    >
                                        Add Expense
                                    </button>
                                </div>
                            </div>

                            {/* Expense Table */}
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-slate-50 text-slate-500">
                                        <tr>
                                            <th className="px-4 py-3">Category</th>
                                            <th className="px-4 py-3">Description</th>
                                            <th className="px-4 py-3">Date</th>
                                            <th className="px-4 py-3">Status</th>
                                            <th className="px-4 py-3 text-right">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {expenses.map(e => (
                                            <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-4 py-3 font-medium text-slate-800">{e.category}</td>
                                                <td className="px-4 py-3 text-slate-500">{e.description}</td>
                                                <td className="px-4 py-3 text-slate-500">{e.date}</td>
                                                <td className="px-4 py-3">
                                                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${e.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                        {e.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 font-bold text-slate-800 text-right">₹{e.amount}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Accounts;
