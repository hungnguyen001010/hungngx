import { IEvent, IEventDetail } from "@/models/event";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IRelation } from "@/models/author";
import { IResponseState, IStatus } from "@/models/types";
import { IBookmark } from "@/models/bookmark";
import { addBookmarkByPostId, deleteBookmarkByPostId, getBookmarkByPostId } from "@/modules/bookmark/get-bookmark-client";
import { IPost } from "@/models/post";
import { getPostByBookmark, getPostByWatcher } from "@/modules/pages/get-post-client";
import { getEventsByBookmark, getEventsByDate } from "@/modules/events/get-event-client";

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
    postWatchers: IPost[];
    postWatcherStatus?: IStatus;
    events: IEvent[];
    eventStatus?: IStatus;
}

const initialState: MapBookmarkState = {
    status: "init",
    error: "",
    records: {},
    posts: [],
    page: 0,
    events: [],
    eventStatus: 'init',
    postStatus: "init",
    postWatchers: [],
    postWatcherStatus: "init",
};


export const fetchEventsByBookmarkAsync = createAsyncThunk<IResponseState<IEvent[]>, { type: string }>(
    "bookmark/fetchEventsByBookmarkAsync",
    async ({ type }, thunkApi) => {
        try {
            const response = await getEventsByDate(0, 0, '', 0, 16);
            // if (response == null) {
            //     return thunkApi.rejectWithValue({ error: "Error", status: "failed" });
            // }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);
export const fetchPostByBookmarkAsync = createAsyncThunk<IResponseState<IPost[]>, { type: string }>(
    "bookmark/fetchPostByBookmarkAsync",
    async ({ type }, thunkApi) => {
        try {
            const response = await getPostByBookmark(type, 0, 16);
            // if (response == null) {
            //     return thunkApi.rejectWithValue({ error: "Error", status: "failed" });
            // }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);

export const fetchPostByWatchedkAsync = createAsyncThunk<IResponseState<IPost[]>, { type: string }>(
    "bookmark/fetchPostByWatchedkAsync",
    async ({ type }, thunkApi) => {
        try {
            const response = await getPostByWatcher(type, 0, 16);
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
            .addCase(fetchEventsByBookmarkAsync.pending, (state, action) => {
                state.eventStatus = "loading";
            })
            .addCase(fetchEventsByBookmarkAsync.fulfilled, (state, action) => {
                state.eventStatus = "succeeded";
                state.events = action.payload.data;
            })
            .addCase(fetchEventsByBookmarkAsync.rejected, (state, action) => {
                state.eventStatus = "failed";
            });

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
            .addCase(fetchPostByWatchedkAsync.pending, (state, action) => {
                state.postWatcherStatus = "loading";
            })
            .addCase(fetchPostByWatchedkAsync.fulfilled, (state, action) => {
                state.postWatcherStatus = "succeeded";
                state.postWatchers = action.payload.data;
            })
            .addCase(fetchPostByWatchedkAsync.rejected, (state, action) => {
                state.postWatcherStatus = "failed";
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
            if (state.records[action.meta.arg.id]) {
                state.records[action.meta.arg.id].bookmark = true;
            }
            const post = state.posts?.find(p => p.id == action.meta.arg.id);
            if (post) {
                post.bookmark = true;
            }

            const postWatchers = state.postWatchers?.find(p => p.id == action.meta.arg.id);
            if (postWatchers) {
                postWatchers.bookmark = true;
            }
            const events = state.events?.find(p => p.eventId == action.meta.arg.id);
            if (events) {
                events.followed = true;
            }

        });
        builder.addCase(postDeleteBookmarkAsync.fulfilled, (state, action) => {
            if (state.records[action.meta.arg.id]) {
                state.records[action.meta.arg.id].bookmark = false;
            }
            const post = state.posts?.find(p => p.id == action.meta.arg.id);
            if (post) {
                post.bookmark = false;
            }

            const postWatchers = state.postWatchers?.find(p => p.id == action.meta.arg.id);
            if (postWatchers) {
                postWatchers.bookmark = false;
            }

            const events = state.events?.find(p => p.eventId == action.meta.arg.id);
            if (events) {
                events.followed = false;
            }

        });
    },
});
export const { setStatusError } = bookmarkSlice.actions;

export default bookmarkSlice;
