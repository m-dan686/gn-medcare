import { create } from "zustand";

const useSalesStore = create((set, get) => ({

    cartItems: [],
    heldBills: [],
    paymentMode: "Cash",
    customer: { name: "", phone: "" },
    roundOffEnabled: true,

    /* =========================
       ADD TO CART (WITH BATCH)
    ========================= */
    addToCart: (product, quantity = 1, discount = 0) =>
        set((state) => {
            const existing = state.cartItems.find(
                (item) =>
                    item.id === product.id && item.batch === product.batch
            );

            if (existing) {
                // Prevent overselling
                if (existing.quantity + quantity > product.availableQty) {
                    alert(`Only ${product.availableQty} available`);
                    return state;
                }

                return {
                    cartItems: state.cartItems.map((item) =>
                        item.id === product.id && item.batch === product.batch
                            ? { ...item, quantity: item.quantity + quantity }
                            : item
                    ),
                };
            }

            // Block expired
            const today = new Date();
            const expiry = new Date(product.expiry);
            if (expiry < today) {
                alert("Cannot sell expired product");
                return state;
            }

            return {
                cartItems: [
                    ...state.cartItems,
                    {
                        ...product,
                        quantity,
                        free: 0,
                        discount,
                    },
                ],
            };
        }),

    /* =========================
       REMOVE
    ========================= */
    removeFromCart: (productId, batch) =>
        set((state) => ({
            cartItems: state.cartItems.filter(
                (item) =>
                    !(item.id === productId && item.batch === batch)
            ),
        })),

    /* =========================
       UPDATE QUANTITY
    ========================= */
    updateQuantity: (productId, batch, quantity) =>
        set((state) => ({
            cartItems: state.cartItems.map((item) => {
                if (item.id === productId && item.batch === batch) {

                    if (quantity > item.availableQty) {
                        alert(`Only ${item.availableQty} available`);
                        return item;
                    }

                    return { ...item, quantity };
                }
                return item;
            }),
        })),

    /* =========================
       UPDATE DISCOUNT
    ========================= */
    updateDiscount: (productId, batch, discount) =>
        set((state) => ({
            cartItems: state.cartItems.map((item) =>
                item.id === productId && item.batch === batch
                    ? { ...item, discount }
                    : item
            ),
        })),

    /* =========================
       UPDATE FREE QUANTITY
    ========================= */
    updateFreeQty: (productId, batch, free) =>
        set((state) => ({
            cartItems: state.cartItems.map((item) =>
                item.id === productId && item.batch === batch
                    ? { ...item, free }
                    : item
            ),
        })),

    /* =========================
       CALCULATE TOTAL
    ========================= */
    calculateTotal: () => {
        const items = get().cartItems;

        let total = items.reduce((sum, item) => {
            const base = item.rate * (item.quantity - (item.free || 0));
            const gstAmount = (base * item.gst) / 100;
            const discountAmount = (base * (item.discount || 0)) / 100;
            return sum + base + gstAmount - discountAmount;
        }, 0);

        if (get().roundOffEnabled) {
            return Math.round(total);
        }

        return parseFloat(total.toFixed(2));
    },

    /* =========================
       HOLD BILL
    ========================= */
    holdBill: () =>
        set((state) => ({
            heldBills: [
                ...state.heldBills,
                {
                    id: Date.now(),
                    items: state.cartItems,
                },
            ],
            cartItems: [],
        })),

    recallHeldBill: (id) =>
        set((state) => {
            const bill = state.heldBills.find((b) => b.id === id);
            return {
                cartItems: bill?.items || [],
                heldBills: state.heldBills.filter((b) => b.id !== id),
            };
        }),

    /* =========================
       COMPLETE SALE
    ========================= */
    completeSale: () =>
        set((state) => ({
            cartItems: [],
        })),

    /* =========================
       UPDATE BATCH
    ========================= */
    updateBatch: (productId, oldBatch, newBatchData) =>
        set((state) => ({
            cartItems: state.cartItems.map((item) =>
                item.id === productId && item.batch === oldBatch
                    ? { ...item, ...newBatchData }
                    : item
            ),
        })),

    /* =========================
       UPDATE RATE
    ========================= */
    updateRate: (productId, batch, rate) =>
        set((state) => ({
            cartItems: state.cartItems.map((item) =>
                item.id === productId && item.batch === batch
                    ? { ...item, rate }
                    : item
            ),
        })),

    /* =========================
       UPDATE GST
    ========================= */
    updateGst: (productId, batch, gst) =>
        set((state) => ({
            cartItems: state.cartItems.map((item) =>
                item.id === productId && item.batch === batch
                    ? { ...item, gst }
                    : item
            ),
        })),

    clearCart: () => set({ cartItems: [] }),
    setCustomer: (customer) => set({ customer }),
    setPaymentMode: (paymentMode) => set({ paymentMode }),
}));

export default useSalesStore;
