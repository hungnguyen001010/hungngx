import { IEvent, IEventDetail } from "@/models/event";
import { IPost } from "@/models/post";
import { IStatus } from "@/models/types";
import { getPostsByAuthor } from "@/modules/pages/get-post-client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface PostAuthorState {
    posts: IPost[];
    status?: IStatus;
    error?: string | null;
    statusMore?: IStatus;
    errorMore?: string | null;
    page: number;
    pageSize: number;
}

const initialState: PostAuthorState = {
    posts: [] as IPost[],
    status: "init",
    statusMore: "init",
    errorMore: null,
    error: null,
    page: 0,
    pageSize: 6,
};

export const fetchPostsByAuthorAsync = createAsyncThunk<IPost[], { authorName: string; page: number; pageSize: number }>(
    "posts/fetchPostsByAuthorAsync",
    async ({ authorName, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByAuthor(authorName, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchMorePostsByAuthorAsync = createAsyncThunk<IPost[], { authorName: string; page: number; pageSize: number }>(
    "posts/fetchMorePostsByAuthorAsync",
    async ({ authorName, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByAuthor(authorName, page, pageSize);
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
    },
    extraReducers: builder => {
        builder
            .addCase(fetchPostsByAuthorAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostsByAuthorAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.posts = action.payload;
                state.page = 0;
            })
            .addCase(fetchPostsByAuthorAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(fetchMorePostsByAuthorAsync.pending, state => {
                state.statusMore = "loading";
            })
            .addCase(fetchMorePostsByAuthorAsync.fulfilled, (state, action) => {
                state.statusMore = "succeeded";
                state.posts = [...state.posts, ...action.payload];
                state.page += 1;
            })
            .addCase(fetchMorePostsByAuthorAsync.rejected, (state, action) => {
                state.statusMore = "failed";
                state.errorMore = action.error.message || null;
            });
    },
});

export const { reSetEvents } = postAuthorSlice.actions;
export default postAuthorSlice;
