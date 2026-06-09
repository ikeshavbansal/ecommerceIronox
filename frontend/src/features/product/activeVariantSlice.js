import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    variantId: null,

    color: null,

    size: null,

    stock: 0,

    image: null,

    finalPrice: 0,
};

const activeVariantSlice = createSlice({
    name: "activeVariant",

    initialState,

    reducers: {
        setVariant: (state, action) => {
            return {
                ...state,
                ...action.payload,
            };
        },
    },
});

export const { setVariant } = activeVariantSlice.actions;

export default activeVariantSlice.reducer;
