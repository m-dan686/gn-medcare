export const calculateGST = (amount, gstPercentage) => (amount * gstPercentage) / 100;

export const calculateLineTotal = (rate, quantity, gstPercentage, discountPercentage = 0) => {
    const base = rate * quantity;
    const gst = calculateGST(base, gstPercentage);
    const discount = (base * discountPercentage) / 100;
    return base + gst - discount;
};

export const calculateGrandTotal = (items) => {
    return items.reduce((sum, item) => {
        return sum + calculateLineTotal(item.rate, item.quantity, item.gst, item.discount);
    }, 0);
};
