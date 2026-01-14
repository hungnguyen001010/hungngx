"use client";

import webSettingSlice from "@/action/websettingSlice";
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { combineReducers } from "redux";

import categorySlice from "@/action/categorySlice";
import popupModalSlice from "@/action/popupModalSlice";
import postAuthorSlice from "@/action/postAuthorSlice";
import postSlice from "@/action/postSlice";
import relationAuthorSlice from "@/action/relationAuthorSlice";
import userSlice from "@/action/userSlice";

export const store = configureStore({
    devTools: process.env.NODE_ENV === "development",
    reducer: combineReducers({
        user: userSlice.reducer,
        relation: relationAuthorSlice.reducer,
        popupModal: popupModalSlice.reducer,
        webSetting: webSettingSlice.reducer,
        postAuthor: postAuthorSlice.reducer,
        category: categorySlice.reducer,
        posts: postSlice.reducer,
    }),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

setupListeners(store.dispatch);

export const useAppDispatch = () => useDispatch<AppDispatch>();

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
