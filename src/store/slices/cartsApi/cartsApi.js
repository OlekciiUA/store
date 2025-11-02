import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export const cartsApi = createApi({
    reducerPath: "cartsApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://dummyjson.com/"
    }),
    endpoints: (builder) => ({
        cartUser: builder.query({
            query: (idUser) => `/carts/user/${idUser}`
        }),
        // clearUserCart: builder.mutation({
        //     query: (cartId) => ({
        //         url: `carts/${cartId}`,
        //         method: "DELETE",
        //     }),
        // }),
        clearUserCart: builder.mutation({
            query: (cartId) => ({
                url: `carts/${cartId}`,
                method: "DELETE",
            }),
            async onQueryStarted(cartId, { queryFulfilled }) {
                console.log(`Sending a request to delete the cart ID: ${cartId}...`);
                try {
                    const { data } = await queryFulfilled;
                    console.log("✅ Response from the server(deleting the recycle bin): ", data);
                } catch (error) {
                    console.error("❌ Error deleting recycle bin:", error);
                }
            },
        }),

        // updateCart: builder.mutation({
        //     query: ({ cartId, products, merge = true }) => ({
        //         url: `carts/${cartId}`,
        //         method: "PUT",
        //         headers: {
        //             "Content-Type": "application/json",
        //         },
        //         body: JSON.stringify({
        //             merge,
        //             products,
        //         }),
        //     }),
        // }),

        updateCart: builder.mutation({
            query: ({ cartId, products, merge = true }) => ({
                url: `carts/${cartId}`,
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    merge,
                    products,
                }),
            }),
            async onQueryStarted({ cartId, products }, { queryFulfilled }) {
                console.log(`Sending a request to update cart ID: ${cartId}...`);
                console.log(" Products:", products);
                try {
                    const { data } = await queryFulfilled;
                    console.log("✅ Response from the server (updating the basket):", data);
                } catch (error) {
                    console.error("❌Error updating cart:", error);
                }
            },
        }),
        deleteCart: builder.mutation({
            query: (cartId) => ({
                url: `carts/${cartId}`,
                method: "DELETE",
            }),

            async onQueryStarted(cartId, { queryFulfilled }) {
                console.log(` A request to delete the cart ID has been sent.: ${cartId}...`);
                try {
                    const { data } = await queryFulfilled;
                    console.log("✅ The cart bin has been successfully deleted:", data);
                } catch (error) {
                    console.error("❌Error deleting cart:", error);
                }
            },
        }),

    })
})

export const {
    useCartUserQuery,
    useClearUserCartMutation,
    useUpdateCartMutation,
    useDeleteCartMutation
} = cartsApi;