import { configureStore } from '@reduxjs/toolkit';
import { productsApi } from './slices/productsAPI/ProductsAPI';
import { usersApi } from './slices/usersApi/usersApi'
import { cartsApi } from './slices/cartsApi/cartsApi';


export const store = configureStore({
    reducer: {
        [usersApi.reducerPath]: usersApi.reducer,
        [productsApi.reducerPath]: productsApi.reducer,
        [cartsApi.reducerPath]: cartsApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware()
        .concat(usersApi.middleware)
        .concat(productsApi.middleware)
        .concat(cartsApi.middleware)
})