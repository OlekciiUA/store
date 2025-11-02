import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const usersApi = createApi({
    reducerPath: "usersApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://dummyjson.com/"
    }),
    endpoints: (builder) => ({
        getUsers: builder.query({
            query: () => 'users',
            providesTags: ["USERS"]
        }),
        getUserById: builder.query({
            query: (id) => `user/${id}`,
            providesTags: ["USERS"]
        }),
        createNewUser: builder.mutation({
            query: (newUser) => ({
                url: "users",
                method: "POST",
                body: newUser,
            }),
            invalidateTags: ["USERS"]
        }),
        delUser: builder.mutation({
            query: (idDelUser) => ({
                url: "users",
                method: "DELETE",
                body: idDelUser
            }),
            invalidateTags: ["USERS"]
        }),
        updateUser: builder.mutation({
            query: (idUpdateUser) => ({
                url: "users",
                method: "PUT",
                body: idUpdateUser
            }),
            invalidateTags: ["USERS"]
        })

    })
})

export const {
    useGetUsersQuery,
    useGetUserByIdQuery,
    useCreateNewUserMutation,
    useDelUserMutation,
    useUpdateUserMutation
} = usersApi;