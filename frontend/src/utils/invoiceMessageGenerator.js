export const generateInvoiceMessage = (bill) => {
    return `
🧾 GN Medcare Pharmacy

Bill No: ${bill.billNumber}
Date: ${new Date(bill.createdAt).toLocaleDateString()}

Customer: ${bill.party.name}

Total Amount: ₹${bill.totals.grandTotal}
Paid: ₹${bill.totals.paidAmount}
Balance: ₹${bill.totals.balanceAmount}

Thank you for choosing GN Medcare!
    `.trim();
};

export const sendViaWhatsApp = (bill) => {
    const message = generateInvoiceMessage(bill);
    const mobile = bill.party.mobile;
    // Remove non-numeric characters from mobile
    const cleanMobile = mobile.replace(/\D/g, '');
    const url = `https://wa.me/91${cleanMobile}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
};

export const sendViaSMS = (bill) => {
    const message = generateInvoiceMessage(bill);
    const mobile = bill.party.mobile;
    const cleanMobile = mobile.replace(/\D/g, '');
    window.location.href = `sms:${cleanMobile}?body=${encodeURIComponent(message)}`;
};
