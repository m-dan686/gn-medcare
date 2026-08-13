export const mockProducts = [
    { id: 1, name: 'Dolo 650', packing: '15 T', batch: 'B1001', expiry: '2027-12-01', stock: 150, mrp: 30, rate: 25, purRate: 20, gst: 12, mfr: 'GSK' },
    { id: 2, name: 'Amoxicillin 500mg', packing: '10 C', batch: 'B1002', expiry: '2028-06-15', stock: 50, mrp: 120, rate: 100, purRate: 85, gst: 18, mfr: 'Cipla' },
    { id: 3, name: 'Paracetamol 500mg', packing: '10 T', batch: 'B1003', expiry: '2028-01-20', stock: 500, mrp: 20, rate: 15, purRate: 10, gst: 12, mfr: 'Sun' },
    { id: 4, name: 'Cough Syrup', packing: '100 ml', batch: 'B1004', expiry: '2027-05-10', stock: 10, mrp: 85, rate: 70, purRate: 50, gst: 18, mfr: 'Dabur' },
    { id: 5, name: 'Vitamin C', packing: '20 T', batch: 'B1005', expiry: '2028-08-30', stock: 200, mrp: 150, rate: 120, purRate: 90, gst: 12, mfr: 'Abbott' },
    { id: 6, name: 'Dolo 650', packing: '15 T', batch: 'B1009', expiry: '2028-12-01', stock: 100, mrp: 35, rate: 28, purRate: 22, gst: 12, mfr: 'GSK' }, // Different batch
];

export const mockSales = [
    { id: 101, date: '2023-10-25', customer: 'John Doe', total: 450, paymentMode: 'Cash' },
    { id: 102, date: '2023-10-25', customer: 'Jane Smith', total: 1200, paymentMode: 'UPI' },
    { id: 103, date: '2023-10-24', customer: 'Walk-in', total: 85, paymentMode: 'Cash' },
    { id: 104, date: '2023-10-24', customer: 'Mike Ross', total: 3400, paymentMode: 'Card' },
];

export const mockCustomers = [
    { id: 1, name: 'John Doe', phone: '9876543210', email: 'john@example.com', address: '123 Main St', credit: 0 },
    { id: 2, name: 'Jane Smith', phone: '9123456780', email: 'jane@example.com', address: '456 Secondary St', credit: 500 },
];

export const mockSuppliers = [
    { id: 1, code: 'SUP001', name: 'Global Pharma', contact: 'Alice', phone: '1112223333', address: '123 Pharma Street, Mumbai, MH 400001', gst: '27AABCU9603R1ZX' },
    { id: 2, code: 'SUP002', name: 'MedLife Distributors', contact: 'Bob', phone: '4445556666', address: '456 Medical Avenue, Delhi, DL 110001', gst: '07AABCM1234F1Z5' },
    { id: 3, code: 'SUP003', name: 'HealthCare Supplies', contact: 'Charlie', phone: '7778889999', address: '789 Health Road, Bangalore, KA 560001', gst: '29AABCH5678G1ZP' },
    { id: 4, code: 'SUP004', name: 'Cipla Distributors', contact: 'David', phone: '5556667777', address: '321 Cipla Complex, Pune, MH 411001', gst: '27AABCC9876H1ZQ' },
];

export const mockDeliveries = [
    { id: 'ORD-001', customer: 'John Doe', status: 'Delivered', amount: 450, date: '2023-10-25' },
    { id: 'ORD-002', customer: 'Jane Smith', status: 'Processing', amount: 1200, date: '2023-10-26' },
    { id: 'ORD-003', customer: 'Mike Ross', status: 'Received', amount: 3400, date: '2023-10-26' },
];
