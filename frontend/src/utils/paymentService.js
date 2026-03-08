export const initiateOnlinePayment = (amount) => {
    console.log("Initiating payment for:", amount);
    // Future Razorpay logic
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ status: 'success', transactionId: 'TXN-' + Date.now() });
        }, 2000);
    });
};
