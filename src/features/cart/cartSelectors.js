export const selectSubTotal = (state) => {
    return state.cart.items.reduce(
        (sum, item) => sum + item.quantity * item.price,
        0
    );
};

export const selectGST = (state) => {
    return selectSubTotal(state) * 0.1;
};

export const selectTotal = (state) => {
    return selectSubTotal(state) + selectGST(state);
};

export const selectCountItems = (state) => {
    return state.cart.items.reduce(
        (n, item) => n + item.quantity,
        0
    );
};