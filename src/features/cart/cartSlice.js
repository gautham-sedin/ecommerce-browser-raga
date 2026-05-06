import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
    },
    reducers: {
        addToCart: (state, action) => {
            const { product, quantity } = action.payload;

            const existing = state.items.find((i) => i.id === product.id);
            const currentQty = existing ? existing.quantity : 0;

            if(currentQty + quantity > product.stock) {
                return;
            }

            if(existing){
                existing.quantity += quantity;
            } else {
                state.items.push({...product, quantity});
            }
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter((t) => t.id !== action.payload);
        },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.items.find((i) => i.id === id);

            if(quantity > item.stock) return;

            if(quantity <= 0) {
                state.items = state.items.filter((i) => i.id !== id);
            } else {
                item.quantity = quantity;
            }
        },
        clearCart(state) {
            state.items = [];
        }
    },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;

export default cartSlice.reducer;