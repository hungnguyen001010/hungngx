import { IEventDetail } from "@/models/event";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IRelation } from "@/models/author";
import { IResponseState, IStatus } from "@/models/types";
import { IBookmark } from "@/models/bookmark";
import { addBookmarkByPostId, deleteBookmarkByPostId, getBookmarkByPostId } from "@/modules/bookmark/get-bookmark-client";
import { IPost } from "@/models/post";
import { getPostByBookmark } from "@/modules/pages/get-post-client";

interface IBookmarkState {
    bookmark: boolean;
    status?: IStatus;
    error?: string | null;
}

interface MapBookmarkState {
    records: Record<string, IBookmarkState>;
    status?: IStatus;
    error?: string | null;
    posts: IPost[];
    page: number;
    postStatus?: IStatus;
}

const initialState: MapBookmarkState = {
    status: "init",
    error: "",
    records: {},
    posts: [],
    page: 0,
    postStatus: "init",
};

export const fetchPostByBookmarkAsync = createAsyncThunk<IResponseState<IPost[]>, { type: string }>(
    "bookmark/fetchPostByBookmarkAsync",
    async ({ type }, thunkApi) => {
        try {
            const response = await getPostByBookmark(type, 0, 3);
            // if (response == null) {
            //     return thunkApi.rejectWithValue({ error: "Error", status: "failed" });
            // }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);

export const fetchBookmarkAsync = createAsyncThunk<IResponseState<boolean>, { id: string; type: string }>(
    "bookmark/fetchBookmarkAsync",
    async ({ id, type }, thunkApi) => {
        try {
            const response = await getBookmarkByPostId(id, type);
            // if (response == null) {
            //     return thunkApi.rejectWithValue({ error: "Error", status: "failed" });
            // }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);

export const postAddBookmarkAsync = createAsyncThunk<IResponseState<IBookmark>, { id: string; type: string }>(
    "bookmark/postAddBookmarkAsync",
    async ({ id, type }, thunkApi) => {
        try {
            const response = await addBookmarkByPostId(id, type);
            if (!response) {
                return thunkApi.rejectWithValue({ error: "Lỗi không xác định", status: "failed" });
            }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);

export const postDeleteBookmarkAsync = createAsyncThunk<IResponseState<IBookmark>, { id: string; type: string }>(
    "bookmark/postDeleteBookmarkAsync",
    async ({ id, type }, thunkApi) => {
        try {
            const response = await deleteBookmarkByPostId(id, type);
            if (!response) {
                return thunkApi.rejectWithValue({ error: "Lỗi không xác định", status: "failed" });
            }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);

const bookmarkSlice = createSlice({
    name: "bookmark",
    initialState,
    reducers: {
        setStatusError: state => {
            state.status = "failed";
            state.error = "Failed";
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchPostByBookmarkAsync.pending, (state, action) => {
                state.postStatus = "loading";
            })
            .addCase(fetchPostByBookmarkAsync.fulfilled, (state, action) => {
                state.postStatus = "succeeded";
                state.posts = action.payload.data;
            })
            .addCase(fetchPostByBookmarkAsync.rejected, (state, action) => {
                state.postStatus = "failed";
            });
        builder
            .addCase(fetchBookmarkAsync.pending, (state, action) => {
                state.records[action.meta.arg.id] = {
                    bookmark: false,
                    status: "loading",
                    error: null,
                };
            })
            .addCase(fetchBookmarkAsync.fulfilled, (state, action) => {
                state.records[action.meta.arg.id] = {
                    bookmark: action.payload.data,
                    status: "succeeded",
                    error: null,
                };
            })
            .addCase(fetchBookmarkAsync.rejected, (state, action) => {
                state.records[action.meta.arg.id] = {
                    bookmark: false,
                    status: "failed",
                    error: "Failed",
                };
            });
        builder.addCase(postAddBookmarkAsync.fulfilled, (state, action) => {
            // state.bookmark = true;
            console.log("state.records[action.meta.arg.id]", state.records[action.meta.arg.id]);
            if (state.records[action.meta.arg.id]) {
                state.records[action.meta.arg.id].bookmark = true;
                console.log("state.records[action.meta.arg.id]", state.records[action.meta.arg.id].bookmark);
            }
        });
        builder.addCase(postDeleteBookmarkAsync.fulfilled, (state, action) => {
            console.log("state.records[action.meta.arg.id] asd ", state.records[action.meta.arg.id]);
            if (state.records[action.meta.arg.id]) {
                state.records[action.meta.arg.id].bookmark = false;
                console.log("state.records[action.meta.arg.id] fa", state.records[action.meta.arg.id].bookmark);
            }
        });
    },
});
export const { setStatusError } = bookmarkSlice.actions;

export default bookmarkSlice;
