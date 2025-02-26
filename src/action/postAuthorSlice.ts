import { GetListPostResponse } from "@/app/interfaces/api-response/api-response";
import { IEvent, IEventDetail } from "@/models/event";
import { IPost } from "@/models/post";
import { IStatus } from "@/models/types";
import { getPostsByAuthor, getPostsByFigure } from "@/modules/pages/get-post-client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface PostAuthorState {
    posts: IPost[];
    status?: IStatus;
    error?: string | null;
    statusMore?: IStatus;
    errorMore?: string | null;
    page: number;
    pageSize: number;
    more: boolean;
    total: number;
}

const initialState: PostAuthorState = {
    posts: [] as IPost[],
    status: "init",
    statusMore: "init",
    errorMore: null,
    error: null,
    more: true,
    page: 0,
    pageSize: 6,
    total: 0,
};

export const fetchPostsByFigureAsync = createAsyncThunk<GetListPostResponse, { userId: number; page: number; pageSize: number }>(
    "posts/fetchPostsByFigureAsync",
    async ({ userId, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByFigure(userId, page, pageSize);
            if (data == null) {
                return {
                    listNewsPage: [],
                    total: 0,
                };
            }
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchMorePostsByFigureAsync = createAsyncThunk<GetListPostResponse, { userId: number; page: number; pageSize: number }>(
    "posts/fetchMorePostsByFigureAsync",
    async ({ userId, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByFigure(userId, page, pageSize);
            if (data == null) {
                return {
                    listNewsPage: [],
                    total: 0,
                };
            }
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchPostsByAuthorAsync = createAsyncThunk<GetListPostResponse, { authorName: string; page: number; pageSize: number }>(
    "posts/fetchPostsByAuthorAsync",
    async ({ authorName, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByAuthor(authorName, page, pageSize);
            if (data == null) {
                return {
                    listNewsPage: [],
                    total: 0,
                };
            }
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchMorePostsByAuthorAsync = createAsyncThunk<GetListPostResponse, { authorName: string; page: number; pageSize: number }>(
    "posts/fetchMorePostsByAuthorAsync",
    async ({ authorName, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByAuthor(authorName, page, pageSize);
            if (data == null) {
                return {
                    listNewsPage: [],
                    total: 0,
                };
            }
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const postAuthorSlice = createSlice({
    name: "postAuthorSlice",
    initialState,
    reducers: {
        reSetEvents: state => {
            state.posts = [];
            state.page = 0;
        },
        updatePosts: (state, action) => {
            state.status = "succeeded";
            state.posts = [];
            state.page = action.payload?.page || 1;
            state.pageSize = action.payload?.pageSize || 6;
            state.more = action.payload?.more || true;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchPostsByAuthorAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostsByAuthorAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.posts = action.payload?.listNewsPage || [];
                state.page = 1;
                state.total = action.payload?.total;
                state.statusMore = "succeeded";
            })
            .addCase(fetchPostsByAuthorAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
                state.statusMore = "succeeded";
            });
        builder
            .addCase(fetchMorePostsByAuthorAsync.pending, state => {
                state.statusMore = "loading";
            })
            .addCase(fetchMorePostsByAuthorAsync.fulfilled, (state, action) => {
                state.statusMore = "succeeded";
                if (action.payload?.listNewsPage?.length > 0) {
                    const listNewsPage = action.payload?.listNewsPage || [];
                    state.posts = [...state.posts, ...listNewsPage];
                    state.page += 1;
                } else {
                    state.more = false;
                }
            })
            .addCase(fetchMorePostsByAuthorAsync.rejected, (state, action) => {
                state.statusMore = "succeeded";
                state.errorMore = action.error.message || null;
            });

        builder
            .addCase(fetchPostsByFigureAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostsByFigureAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.posts = action.payload?.listNewsPage || [];
                state.page = 1;
                state.total = action.payload?.total;
            })
            .addCase(fetchPostsByFigureAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });

        builder
            .addCase(fetchMorePostsByFigureAsync.pending, state => {
                state.statusMore = "loading";
            })
            .addCase(fetchMorePostsByFigureAsync.fulfilled, (state, action) => {
                state.statusMore = "succeeded";
                if (action.payload?.listNewsPage?.length > 0) {
                    const listNewsPage = action.payload?.listNewsPage || [];
                    state.posts = [...state.posts, ...listNewsPage];
                    state.page += 1;
                } else {
                    state.more = false;
                }
            })
            .addCase(fetchMorePostsByFigureAsync.rejected, (state, action) => {
                state.statusMore = "failed";
                state.errorMore = action.error.message || null;
            });
    },
});

export const { reSetEvents, updatePosts } = postAuthorSlice.actions;
export default postAuthorSlice;
