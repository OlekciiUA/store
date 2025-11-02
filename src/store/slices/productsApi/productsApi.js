import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export const productsApi = createApi({
    reducerPath: "productsApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://dummyjson.com/"
    }),
    endpoints: (builder) => ({
        // getProducts: builder.query({
        //     query: ({ skip = 12, sortBy, order }) => `products?limit=12&skip=${skip}&sortBy=${sortBy}&order=${order}`,
        //     providesTags: ["PRODUCTS"]
        // }),
        getSortProducts: builder.query({
            query: ({ limit = 12, slug, skip = 0, sortBy = "price", order = "asc" }) => {
                if (slug) {
                    return `/products/category/${slug}?limit=${limit}&skip=${skip}&sortBy=${sortBy}&order=${order}`;
                }
                return `/products?limit=${limit}&skip=${skip}&sortBy=${sortBy}&order=${order}`;
            },
            providesTags: ["PRODUCTS"]
        }),
        getProducts: builder.query({
            query: ({ limit, skip }) => `/products?limit=${limit}&skip=${skip}`
        }),
        getSortProductsByTags: builder.query({
            query: (slug) => `products/category/${slug}?select=tags`
        }),
        getSortProductsByAvailabilityStatus: builder.query({
            query: ({ limit, skip, order }) => `products?limit=${limit}&skip=${skip}&sortBy=availabilityStatus&order=${order}`
        }),
        getSortProductsById: builder.query({
            query: (slug) => `products/category/${slug}?select=id,discountPercentage,thumbnail`
        }),
        getSortProductsByIdImg: builder.query({
            query: (slug) => `products/category/${slug}?select=id,thumbnail`
        }),
        getSortProductsByDiscount: builder.query({
            query: (limit) => `products?limit=${limit}&sortBy=discountPercentage&order=desc`
        }),
        getSortProductsByData: builder.query({
            query: (limit) => `products?limit=${limit}&sortBy=discountPercentage&order=desc`
        }),
        getCategoriesProducts: builder.query({
            query: () => '/products/categories/'
        }),
        getCategoriesProductsList: builder.query({
            query: () => '/products/category-list'
        }),
        getSingleProduct: builder.query({
            query: (id) => `products/${id}`
        }),
        createNewProduct: builder.mutation({
            query: (newProduct) => ({
                url: "products",
                method: "POST",
                body: newProduct,
            }),
            invalidateTags: ["PRODUCTS"]
        }),
        delProduct: builder.mutation({
            query: (idDelProduct) => ({
                url: "products",
                method: "DELETE",
                body: idDelProduct,
            }),
            invalidateTags: ["PRODUCTS"]
        }),
        updateProduct: builder.mutation({
            query: (idUpdateProduct) => ({
                url: "product",
                method: "PUT",
                body: idUpdateProduct
            }),
            invalidateTags: ["PRODUCTS"]
        }),

    })
})

export const {
    useGetProductsQuery,
    useLazyGetProductsQuery,
    useGetSortProductsQuery,
    useLazyGetSortProductsQuery,
    useGetSortProductsByTagsQuery,
    useLazyGetSortProductsByIdQuery,
    useLazyGetSortProductsByAvailabilityStatusQuery,
    useLazyGetSortProductsByIdImgQuery,
    useGetSortProductsByDiscountQuery,
    useGetCategoriesProductsQuery,
    useGetCategoriesProductsListQuery,
    useGetSingleProductQuery,
    useLazyGetSingleProductQuery,
    useCreateNewProductMutation,
    useDelProductMutation,
    useUpdateProductMutation,

} = productsApi;
