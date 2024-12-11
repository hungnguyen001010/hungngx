'use client';

import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { createBrowserHistory } from 'history';
import { combineReducers } from 'redux';
import { createReduxHistoryContext } from 'redux-first-history';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';


let brHistory = null;
let storeClient = null;
let createReduxHistoryClient = null;
try {
  brHistory = createBrowserHistory();
  // Setup redux-first-history
  const { createReduxHistory, routerMiddleware, routerReducer } =
    createReduxHistoryContext({ history: brHistory });

  createReduxHistoryClient = createReduxHistory;
  storeClient = configureStore({
    devTools: process.env.NODE_ENV === 'development',
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat([
        // docsApi.middleware,
        routerMiddleware,
      ]),
    reducer: combineReducers({
      router: routerReducer,
      // [docsApi.reducerPath]: docsApi.reducer,
    }),
  });
} catch (ex) {

}

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<any>;
// <typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = any;
//  typeof store.dispatch;


export const store = storeClient;

if (store != null) {
  setupListeners(store.dispatch);
}

export const history = createReduxHistoryClient ? createReduxHistoryClient(store) : null;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
