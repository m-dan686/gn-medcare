export const getAllBills = () => {
    const data = localStorage.getItem("gnmedcare_bills");
    return data ? JSON.parse(data) : [];
};

export const saveBill = (bill) => {
    const bills = getAllBills();
    // Add UUID if not present
    const newBill = {
        ...bill,
        id: bill.id || Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    bills.push(newBill);
    localStorage.setItem("gnmedcare_bills", JSON.stringify(bills));
    return newBill;
};

export const getBillsByType = (type) => {
    const bills = getAllBills();
    return bills.filter(bill => bill.type === type);
};

export const getBillById = (id) => {
    const bills = getAllBills();
    return bills.find(bill => bill.id === id);
};

export const updateBill = (updatedBill) => {
    const bills = getAllBills();
    const index = bills.findIndex(b => b.id === updatedBill.id);

    if (index !== -1) {
        bills[index] = {
            ...updatedBill,
            updatedAt: new Date().toISOString()
        };
        localStorage.setItem("gnmedcare_bills", JSON.stringify(bills));
        return true;
    }
    return false;
};

export const deleteBill = (id) => {
    const bills = getAllBills();
    const filteredBills = bills.filter(b => b.id !== id);
    localStorage.setItem("gnmedcare_bills", JSON.stringify(filteredBills));
};
