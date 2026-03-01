import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./ApiSlice";
import authSlice from "../features/auth/AuthSlice";
import storage from "redux-persist/lib/storage";
import {
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from "redux-persist";
import { encryptTransform } from "redux-persist-transform-encrypt";
import Slice from "../features/Slice";

// Create an encryption transform
const encryptor = encryptTransform({
    secretKey: 'vcpl_secretKey',
    onError: function(error) {
        console.error('Encryption error:', error);
    }
});

const authPersistConfig = {
    key: "auth",
    storage,
    transforms: [encryptor],
};
const userPersistConfig = {
    key: "user",
    storage,
    transforms: [encryptor],
};

const persistedAuthReducer = persistReducer(authPersistConfig, authSlice);
const persistedUserReducer = persistReducer(userPersistConfig, Slice);

export const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        auth: persistedAuthReducer,
        user: persistedUserReducer,
    },
    middleware: getdefaultMiddleware =>
        getdefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }).concat(apiSlice.middleware),
    devTools: false
});
