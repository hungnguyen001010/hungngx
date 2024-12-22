import { IPost, IPostDetail } from "@/models/post";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IStatus } from "@/models/types";
import { getPostsByAuthor, getPostsByCategory, getPostsByTag } from "@/modules/pages/get-post-client";

interface PostState {
    posts: IPost[];
    status?: IStatus;
    error?: string | null;
    page: number;
    pageSize: number;
    more: boolean;
}

const initialState: PostState = {
    posts: [] as IPost[],
    status: "init",
    error: null,
    page: 0,
    pageSize: 6,
    more: true,
};

export const fetchPostsByCategoryIdAsync = createAsyncThunk<IPost[], { categoryId: string; page: number; pageSize: number; more: boolean }>(
    "category/fetchPostByCategoryId",
    async ({ categoryId, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByCategory(categoryId, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchPostsByTagIdAsync = createAsyncThunk<IPost[], { tagId: string; page: number; pageSize: number; more: boolean }>(
    "tag/fetchPostsByTagIdAsync",
    async ({ tagId, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByTag(tagId, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchPostsByAuthorIdAsync = createAsyncThunk<IPost[], { authorId: string; page: number; pageSize: number; more: boolean }>(
    "aithor/fetchPostsByAuthorIdAsync",
    async ({ authorId, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByAuthor(authorId, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const postSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {
        reSetPosts: state => {
            state.posts = [];
            state.page = 0;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchPostsByCategoryIdAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostsByCategoryIdAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (action.meta.arg.more) {
                    state.posts = [...state.posts, ...action.payload];
                    state.page += 1;
                } else {
                    state.posts = action.payload;
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload.length != 0 && action.payload.length == action.meta.arg.pageSize;
            })
            .addCase(fetchPostsByCategoryIdAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(fetchPostsByTagIdAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostsByTagIdAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (action.meta.arg.more) {
                    state.posts = [...state.posts, ...action.payload];
                    state.page += 1;
                } else {
                    state.posts = action.payload;
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload.length != 0 && action.payload.length == action.meta.arg.pageSize;
            })
            .addCase(fetchPostsByTagIdAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(fetchPostsByAuthorIdAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostsByAuthorIdAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (action.meta.arg.more) {
                    state.posts = [...state.posts, ...action.payload];
                    state.page += 1;
                } else {
                    state.posts = action.payload;
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload.length != 0 && action.payload.length == action.meta.arg.pageSize;
            })
            .addCase(fetchPostsByAuthorIdAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
    },
});

export const { reSetPosts } = postSlice.actions;
export default postSlice;
