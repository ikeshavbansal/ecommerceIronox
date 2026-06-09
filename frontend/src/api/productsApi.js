import { baseApi } from "./baseApi";

import { products } from "../mocks/product";

export const productsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query({
            queryFn: async () => {
                return {
                    data: products,
                };
            },
        }),

        getProductBySlug: builder.query({
            queryFn: async (slug) => {
                const product = products.find((p) => p.slug === slug);

                return {
                    data: product,
                };
            },
        }),
    }),
});

export const { useGetProductsQuery, useGetProductBySlugQuery } = productsApi;
