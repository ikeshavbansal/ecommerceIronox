import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
};

const cartSlice = createSlice({
    name: "cart",

    initialState,

    reducers: {
        addItem(state, action) {
            const existing = state.items.find(
                (item) => item.variantId === action.payload.variantId
            );

            if (existing) {
                existing.quantity++;
            } else {
                state.items.push({
                    ...action.payload,
                    quantity: 1,
                });
            }
        },

        removeItem(state, action) {
            state.items = state.items.filter(
                (item) => item.variantId !== action.payload
            );
        },

        increaseQty(state, action) {
            const item = state.items.find(
                (i) => i.variantId === action.payload
            );

            if (item) item.quantity++;
        },

        decreaseQty(state, action) {
            const item = state.items.find(
                (i) => i.variantId === action.payload
            );

            if (item && item.quantity > 1) {
                item.quantity--;
            }
        },

        clearCart(state) {
            state.items = [];
        },
    },
});

export const { addItem, removeItem, increaseQty, decreaseQty, clearCart } =
    cartSlice.actions;

export default cartSlice.reducer;
