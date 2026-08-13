import api from "./api";

const SALES_ENDPOINT = "/v1/sales/simple";
const PURCHASES_ENDPOINT = "/v1/purchases/simple";
const SALES_GET_ENDPOINT = "/v1/sales";
const PURCHASES_GET_ENDPOINT = "/v1/purchases";

// ─── BACKEND FETCH OPERATIONS ─────────────────────────────────────────────────

/**
 * Fetch all sales bills from the backend database.
 */
export const fetchSalesBillsFromBackend = async () => {
    try {
        const response = await api.get(SALES_GET_ENDPOINT);
        return response.data || [];
    } catch (error) {
        console.error('[billService] Failed to fetch sales from backend:', error);
        return [];
    }
};

/**
 * Fetch a single sales bill from the backend by ID.
 */
export const fetchSalesBillByIdFromBackend = async (id) => {
    try {
        const response = await api.get(`${SALES_GET_ENDPOINT}/${id}`);
        return response.data;
    } catch (error) {
        console.error('[billService] Failed to fetch bill by ID from backend:', error);
        return null;
    }
};

/**
 * Fetch all purchase bills from the backend database.
 */
export const fetchPurchaseBillsFromBackend = async () => {
    try {
        const response = await api.get(PURCHASES_GET_ENDPOINT);
        return response.data || [];
    } catch (error) {
        console.error('[billService] Failed to fetch purchases from backend:', error);
        return [];
    }
};

// ─── LOCAL STORAGE HELPERS (fallback for offline / bill retrieval) ───────────
const LS_KEY = "gnmedcare_bills";

const saveToLocalStorage = (bill) => {
    try {
        const bills = getFromLocalStorage();
        bills.push(bill);
        localStorage.setItem(LS_KEY, JSON.stringify(bills));
    } catch (e) {
        console.warn("localStorage write failed:", e);
    }
};

const getFromLocalStorage = () => {
    try {
        const data = localStorage.getItem(LS_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        return [];
    }
};

// ─── SALES BILL ──────────────────────────────────────────────────────────────

/**
 * Save a sales bill to the backend database.
 * Also caches the result in localStorage so ViewSalesBill can read it without auth.
 */
export const saveBill = async (bill) => {
    if (bill.type === "purchase") {
        return await savePurchaseBill(bill);
    }
    return await saveSalesBill(bill);
};

export const saveSalesBill = async (billData) => {
    // Map frontend bill format to backend DTO
    const requestPayload = {
        billNumber: billData.billNumber,
        customerName: billData.party?.name || billData.customerName || "Walk-in",
        customerPhone: billData.party?.mobile || billData.customerPhone || "",
        paymentMode: billData.paymentMode || "Cash",
        items: (billData.items || []).map((item) => ({
            productName: item.productName || item.name || "",
            batch: item.batch || item.batchNo || "",
            expiry: item.expiry || "",
            quantity: Number(item.quantity) || 1,
            freeQuantity: Number(item.free) || 0,
            rate: Number(item.rate) || 0,
            discountPercent: Number(item.discountPercent) || Number(item.discount) || 0,
            taxPercent: Number(item.taxPercent) || Number(item.gst) || 0,
            total: Number(item.total) || Number(item.amount) || 0,
        })),
    };

    try {
        const response = await api.post(SALES_ENDPOINT, requestPayload);
        const savedBill = {
            ...billData,
            ...response.data,
            id: response.data.id,
            createdAt: new Date().toISOString(),
        };
        saveToLocalStorage(savedBill); // cache so ViewSalesBill can read it
        return savedBill;
    } catch (error) {
        const errMsg = error?.response?.data?.message || error?.response?.data || error?.message || 'Unknown error';
        const status = error?.response?.status;
        console.error(`[SalesService] Backend save FAILED (HTTP ${status}):`, errMsg, error?.response?.data);
        
        // Only fallback to localStorage if backend is down (network error) - NOT for 4xx/5xx errors
        if (!error.response) {
            console.warn('[SalesService] Backend is offline. Saving to localStorage as fallback.');
            const fallbackBill = {
                ...billData,
                id: billData.id || Date.now().toString(),
                createdAt: new Date().toISOString(),
            };
            saveToLocalStorage(fallbackBill);
            return fallbackBill;
        }
        
        throw new Error(`Backend error (${status}): ${JSON.stringify(errMsg)}`);
    }
};

// ─── PURCHASE BILL ───────────────────────────────────────────────────────────

export const savePurchaseBill = async (billData) => {
    const requestPayload = {
        billNumber: billData.billNumber,
        invoiceNumber: billData.invoiceNo || "",
        parcelNumber: billData.parcelNo || "",
        supplierName: billData.party?.name || billData.supplierName || "Unknown Supplier",
        invoiceDate: billData.invoiceDate || new Date().toISOString().split("T")[0],
        paymentStatus: billData.paymentMode || billData.paymentStatus || "Credit",
        invoiceAmount: Number(billData.invoiceAmt) || 0,
        items: (billData.items || []).map((item) => ({
            medicineName: item.productName || item.name || "",
            manufacturer: item.manufacturer || item.mfr || "",
            batchNumber: item.batch || item.batchNumber || "",
            expiryDate: item.expiry || item.expiryDate || "",
            quantity: Number(item.quantity) || 1,
            unitPrice: Number(item.rate) || Number(item.purRate) || 0,
            saleRate: Number(item.salRate) || 0,
            mrp: Number(item.mrp) || 0,
            gstPercent: Number(item.taxPercent) || Number(item.taxPerc) || 12,
            discountPercent: Number(item.discountPercent) || Number(item.pDisPerc) || 0,
            totalAmount: Number(item.total) || Number(item.amt) || 0,
        })),
    };

    try {
        const response = await api.post(PURCHASES_ENDPOINT, requestPayload);
        const savedBill = {
            ...billData,
            ...response.data,
            id: response.data.id,
            createdAt: new Date().toISOString(),
        };
        saveToLocalStorage(savedBill);
        return savedBill;
    } catch (error) {
        const errMsg = error?.response?.data?.message || error?.response?.data || error?.message || 'Unknown error';
        const status = error?.response?.status;
        console.error(`[PurchaseService] Backend save FAILED (HTTP ${status}):`, errMsg);
        
        if (!error.response) {
            console.warn('[PurchaseService] Backend is offline. Saving to localStorage as fallback.');
            const fallbackBill = {
                ...billData,
                id: billData.id || Date.now().toString(),
                createdAt: new Date().toISOString(),
            };
            saveToLocalStorage(fallbackBill);
            return fallbackBill;
        }
        
        throw new Error(`Backend error (${status}): ${JSON.stringify(errMsg)}`);
    }
};

// ─── READ OPERATIONS ─────────────────────────────────────────────────────────

export const getAllBills = () => {
    return getFromLocalStorage();
};

export const getBillsByType = (type) => {
    return getFromLocalStorage().filter((b) => b.type === type);
};

export const getBillById = (id) => {
    return getFromLocalStorage().find((b) => b.id === id || b.id === id.toString());
};

export const updateBill = (updatedBill) => {
    const bills = getFromLocalStorage();
    const index = bills.findIndex((b) => b.id === updatedBill.id);
    if (index !== -1) {
        bills[index] = { ...updatedBill, updatedAt: new Date().toISOString() };
        localStorage.setItem(LS_KEY, JSON.stringify(bills));
        return true;
    }
    return false;
};

export const deleteBill = (id) => {
    const bills = getFromLocalStorage().filter((b) => b.id !== id);
    localStorage.setItem(LS_KEY, JSON.stringify(bills));
};
