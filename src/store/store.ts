"use client";

import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { combineReducers } from "redux";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import webSettingSlice from "@/action/websettingSlice";
import eventSlice from "@/action/eventSlice";
import eventHeroSlice from "@/action/eventHeroSlice";
import userSlice from "@/action/userSlice";
import relationAuthorSlice from "@/action/relationAuthorSlice";
import eventAuthorSlice from "@/action/eventAuthorSlice";
import postAuthorSlice from "@/action/postAuthorSlice";
import categorySlice from "@/action/categorySlice";
import postSlice from "@/action/postSlice";
import eventDetailSlice from "@/action/eventDetailSlice";
import happySlice from "@/action/happySlice";
import popupModalSlice from "@/action/popupModalSlice";
import commentSlice from "@/action/commentSlice";
import bookmarkSlice from "@/action/bookmarkSlice";
import docViewerSlice from "@/action/docViewerSlice";
import figureSlice from "@/action/figureSlice";
import awardSlice from "@/action/awardSlice";
import collectionSlice from "@/action/collectionSlice";

export const store = configureStore({
    devTools: process.env.NODE_ENV === "development",
    reducer: combineReducers({
        user: userSlice.reducer,
        relation: relationAuthorSlice.reducer,
        popupModal: popupModalSlice.reducer,
        webSetting: webSettingSlice.reducer,
        events: eventSlice.reducer,
        eventHeros: eventHeroSlice.reducer,
        eventAuthor: eventAuthorSlice.reducer,
        postAuthor: postAuthorSlice.reducer,
        category: categorySlice.reducer,
        posts: postSlice.reducer,
        eventDetail: eventDetailSlice.reducer,
        happy: happySlice.reducer,
        comment: commentSlice.reducer,
        bookmark: bookmarkSlice.reducer,
        docViewer: docViewerSlice.reducer,
        figure: figureSlice.reducer,
        award: awardSlice.reducer,
        collection: collectionSlice.reducer,
    }),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

setupListeners(store.dispatch);

export const useAppDispatch = () => useDispatch<AppDispatch>();

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
