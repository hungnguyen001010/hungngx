import { IPost, IPostDetail } from "@/models/post";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IStatus } from "@/models/types";
import {
    getPostsByAuthor,
    getPostsByCategory,
    getPostsByCategorys,
    getPostsByCategoryType,
    getPostsBySearchText,
    getPostsByTag,
} from "@/modules/pages/get-post-client";
import { GetListPostResponse } from "@/app/interfaces/api-response/api-response";

export interface SearchPostState {
    text: string;
    time: string;
    category: string;
    type: string;
}

interface PostState {
    posts: IPost[];
    status?: IStatus;
    error?: string | null;
    page: number;
    pageSize: number;
    more: boolean;
    total: number;
    search: SearchPostState;
}

const initialState: PostState = {
    posts: [] as IPost[],
    status: "init",
    error: null,
    page: 0,
    pageSize: 6,
    more: true,
    total: 0,
    search: {
        text: "",
        time: "",
        category: "",
        type: "",
    },
};

export const fetchPostsByCategoryIdAsync = createAsyncThunk<
    IPost[],
    { categoryId: string; page: number; pageSize: number; more: boolean; destinationId?: string }
>("category/fetchPostByCategoryId", async ({ categoryId, page, pageSize, destinationId: destination }, thunkApi) => {
    try {
        const data = await getPostsByCategory(categoryId, 0, page, pageSize, destination);
        return data;
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data });
    }
});

export const fetchPostsByCategoryTypeAsync = createAsyncThunk<IPost[], { categoryType: string; page: number; pageSize: number; more: boolean }>(
    "category/fetchPostsByCategoryTypeAsync",
    async ({ categoryType, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByCategoryType(categoryType, 0, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchPostsByMutilCategoryIdAsync = createAsyncThunk<IPost[], { categoryIds: string[]; page: number; pageSize: number; more: boolean }>(
    "category/fetchPostsByMutilCategoryIdAsync",
    async ({ categoryIds, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByCategorys(categoryIds, 0, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchPostsByCategoryIdExtraAsync = createAsyncThunk<
    IPost[],
    {
        categoryId: string;
        type: number;
        page: number;
        pageSize: number;
        more: boolean;
        child?: number;
        destinationId?: string;
    }
>("category/fetchPostsByCategoryIdExtraAsync", async ({ categoryId, type, page, pageSize, child, destinationId }, thunkApi) => {
    try {
        const data = await getPostsByCategory(categoryId, type, page, pageSize, destinationId, child);
        return data;
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err?.data ?? err?.message });
    }
});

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

export const fetchPostsByAuthorIdAsync = createAsyncThunk<GetListPostResponse, { authorId: string; page: number; pageSize: number; more: boolean }>(
    "aithor/fetchPostsByAuthorIdAsync",
    async ({ authorId, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsByAuthor(authorId, page, pageSize);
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

export const fetchPostBySearchText = createAsyncThunk<GetListPostResponse, { search: SearchPostState; page: number; pageSize: number; more: boolean }>(
    "search/fetchPostBySearchText",
    async ({ search, page, pageSize }, thunkApi) => {
        try {
            const data = await getPostsBySearchText(search?.text, search?.time, search?.category, search?.type, page, pageSize);
            if (data == null) {
                return {
                    listNewsPage: [],
                    total: 0,
                };
            }
            return {
                listNewsPage: data,
                total: data.length,
            };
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
        updatePosts: (state, action) => {
            state.status = "succeeded";
            state.posts = [];
            state.page = action.payload?.page || 1;
            state.pageSize = action.payload?.pageSize || 6;
            state.more = action.payload?.more || true;
        },
        changeSearch: (state, action) => {
            state.search = action.payload;
            state.posts = [];
            state.page = 0;
            state.status = "succeeded";
            state.more = false;
        },
        setTagPost: (state, action) => {
            const posts = action.payload || [];
            const pageSize = action.payload?.pageSize || 12;
            state.posts = posts;
            state.page = Math.floor(posts.length / pageSize) + 1;
            state.more = true;
            state.status = "succeeded";
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchPostsByCategoryIdAsync.pending, (state, action) => {
                if (action.meta.arg.more) {
                    state.status = "loading";
                } else {
                    state.status = "moreloading";
                }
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
            .addCase(fetchPostsByMutilCategoryIdAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostsByMutilCategoryIdAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (action.meta.arg.more) {
                    state.posts = [...state.posts, ...action.payload.sort((c1, c2) => c2.tsPublished - c1.tsPublished)];
                    state.page += 1;
                } else {
                    state.posts = action.payload.sort((c1, c2) => c2.tsPublished - c1.tsPublished);
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload.length != 0 && action.payload.length == action.meta.arg.pageSize;
            })
            .addCase(fetchPostsByMutilCategoryIdAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(fetchPostsByCategoryTypeAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostsByCategoryTypeAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (action.meta.arg.more) {
                    state.posts = [...state.posts, ...action.payload.sort((c1, c2) => c2.tsPublished - c1.tsPublished)];
                    state.page += 1;
                } else {
                    state.posts = action.payload.sort((c1, c2) => c2.tsPublished - c1.tsPublished);
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload.length != 0 && action.payload.length == action.meta.arg.pageSize;
            })
            .addCase(fetchPostsByCategoryTypeAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(fetchPostsByCategoryIdExtraAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostsByCategoryIdExtraAsync.fulfilled, (state, action) => {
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
            .addCase(fetchPostsByCategoryIdExtraAsync.rejected, (state, action) => {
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
                    if (action.payload?.listNewsPage?.length > 0) {
                        const listNewsPage = action.payload?.listNewsPage || [];
                        state.posts = [...state.posts, ...listNewsPage];
                        state.page += 1;
                    }
                } else {
                    state.posts = action.payload?.listNewsPage || [];
                    state.total = action.payload?.total;
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload?.listNewsPage.length != 0 && action.payload?.listNewsPage?.length == action.meta.arg.pageSize;
            })
            .addCase(fetchPostsByAuthorIdAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(fetchPostBySearchText.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchPostBySearchText.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (action.meta.arg.more) {
                    if (action.payload?.listNewsPage?.length > 0) {
                        const listNewsPage = action.payload?.listNewsPage || [];
                        state.posts = [...state.posts, ...listNewsPage];
                        state.page += 1;
                    }
                } else {
                    state.posts = action.payload?.listNewsPage || [];
                    state.total = action.payload?.total;
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload?.listNewsPage.length != 0 && action.payload?.listNewsPage?.length == action.meta.arg.pageSize;
                state.search = action.meta.arg.search;
            })
            .addCase(fetchPostBySearchText.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
    },
});

export const { reSetPosts, changeSearch, updatePosts, setTagPost } = postSlice.actions;
export default postSlice;
