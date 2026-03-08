import { create } from 'zustand';

// Initial Mock Data for Accounts
const initialExpenses = [
    { id: 1, date: '2026-02-10', category: 'Rent', description: 'Shop Rent Feb', amount: 15000, status: 'Paid' },
    { id: 2, date: '2026-02-11', category: 'Utilities', description: 'Electricity Bill', amount: 2500, status: 'Pending' },
    { id: 3, date: '2026-02-11', category: 'Salary', description: 'Staff Salary Advance', amount: 5000, status: 'Paid' },
];

const initialReceivables = [
    { id: 101, customer: 'John Doe', invoice: 'INV-001', date: '2026-02-01', amount: 4500, paid: 2000, due: 2500, status: 'Partial' },
    { id: 102, customer: 'City Hospital', invoice: 'INV-005', date: '2026-02-05', amount: 12000, paid: 0, due: 12000, status: 'Unpaid' },
];

const initialPayables = [
    { id: 201, supplier: 'Global Pharma', invoice: 'PUR-892', date: '2026-01-20', amount: 25000, paid: 10000, due: 15000, status: 'Partial' },
    { id: 202, supplier: 'MedLife Dist', invoice: 'PUR-901', date: '2026-02-02', amount: 8000, paid: 0, due: 8000, status: 'Unpaid' },
];

const useAccountsStore = create((set, get) => ({
    expenses: initialExpenses,
    receivables: initialReceivables,
    payables: initialPayables,
    bankBalance: 125000,
    cashInHand: 45200,

    // Actions
    addExpense: (expense) => set((state) => ({
        expenses: [{ ...expense, id: Date.now() }, ...state.expenses],
        // If expense is paid immediately, deduct from cash (simplified logic)
        cashInHand: expense.status === 'Paid' ? state.cashInHand - expense.amount : state.cashInHand
    })),

    recordPayment: (type, id, amount) => set((state) => {
        if (type === 'Receivable') {
            // Processing Incoming Payment
            const updatedReceivables = state.receivables.map(r => {
                if (r.id === id) {
                    const newPaid = r.paid + amount;
                    const newDue = r.amount - newPaid;
                    return { ...r, paid: newPaid, due: newDue, status: newDue <= 0 ? 'Paid' : 'Partial' };
                }
                return r;
            });
            return { receivables: updatedReceivables, cashInHand: state.cashInHand + amount };
        } else {
            // Processing Outgoing Payment
            const updatedPayables = state.payables.map(p => {
                if (p.id === id) {
                    const newPaid = p.paid + amount;
                    const newDue = p.amount - newPaid;
                    return { ...p, paid: newPaid, due: newDue, status: newDue <= 0 ? 'Paid' : 'Partial' };
                }
                return p;
            });
            return { payables: updatedPayables, bankBalance: state.bankBalance - amount };
        }
    }),

    // Computed Values (Getters)
    getSummary: () => {
        const state = get();
        const totalReceivable = state.receivables.reduce((sum, r) => sum + r.due, 0);
        const totalPayable = state.payables.reduce((sum, p) => sum + p.due, 0);
        const totalExpenses = state.expenses.reduce((sum, e) => sum + e.amount, 0);
        // Profit is loosely calculated here as Inflow - Outflow for demo (Real profit needs Sales - COGS)
        const monthlyProfit = 45000 - totalExpenses; // Mock base profit

        return {
            totalReceivable,
            totalPayable,
            totalExpenses,
            monthlyProfit,
            cashInHand: state.cashInHand,
            bankBalance: state.bankBalance
        };
    }
}));

export default useAccountsStore;
