import { IEvent, IEventDetail } from "@/models/event";
import { IStatus } from "@/models/types";
import { getEventsByDate } from "@/modules/events/get-event-client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface EventState {
    events: IEvent[];
    status?: IStatus;
    error?: string | null;
    statusMore?: IStatus;
    errorMore?: string | null;
    page: number;
    pageSize: number;
    more: boolean;
}

const initialState: EventState = {
    events: [] as IEvent[],
    status: "init",
    statusMore: "init",
    errorMore: null,
    error: null,
    page: 0,
    pageSize: 6,
    more: true,
};

export const fetchEventsByDestinationAsync = createAsyncThunk<IEvent[], { location: string; page: number; pageSize: number }>(
    "events/fetchEventsByDestinationAsync",
    async ({ location, page, pageSize }, thunkApi) => {
        try {
            const data = await getEventsByDate(0, 0, location, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);
export const fetchMoreEventsByDestinationAsync = createAsyncThunk<IEvent[], { location: string; page: number; pageSize: number }>(
    "events/fetchMoreEventsByDestinationAsync",
    async ({ location, page, pageSize }, thunkApi) => {
        try {
            const data = await getEventsByDate(0, 0, location, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchEventsByAuthorAsync = createAsyncThunk<IEvent[], { authorId: number; page: number; pageSize: number }>(
    "events/fetchEventsByAuthorAsync",
    async ({ authorId, page, pageSize }, thunkApi) => {
        try {
            const data = await getEventsByDate(0, authorId, '', page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchMoreEventsByAuthorAsync = createAsyncThunk<IEvent[], { authorId: number; page: number; pageSize: number }>(
    "events/fetchMoreEventsByAuthorAsync",
    async ({ authorId, page, pageSize }, thunkApi) => {
        try {
            const data = await getEventsByDate(0, authorId, '', page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const eventAuthorSlice = createSlice({
    name: "eventAuthorSlice",
    initialState,
    reducers: {
        reSetEvents: state => {
            state.events = [];
            state.page = 0;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchEventsByAuthorAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchEventsByAuthorAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.events = action.payload;
                state.page = 1;
                state.more = action.payload.length == 0;
            })
            .addCase(fetchEventsByAuthorAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(fetchMoreEventsByAuthorAsync.pending, state => {
                state.statusMore = "loading";
            })
            .addCase(fetchMoreEventsByAuthorAsync.fulfilled, (state, action) => {
                state.statusMore = "succeeded";
                state.events = [...state.events, ...action.payload];
                state.page += 1;
                state.more = action.payload.length == 0;
            })
            .addCase(fetchMoreEventsByAuthorAsync.rejected, (state, action) => {
                state.statusMore = "failed";
                state.errorMore = action.error.message || null;
            });

        builder
            .addCase(fetchEventsByDestinationAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchEventsByDestinationAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.events = action.payload;
                state.page = 1;
                state.more = action.payload.length == 0;
            })
            .addCase(fetchEventsByDestinationAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(fetchMoreEventsByDestinationAsync.pending, state => {
                state.statusMore = "loading";
            })
            .addCase(fetchMoreEventsByDestinationAsync.fulfilled, (state, action) => {
                state.statusMore = "succeeded";
                state.events = [...state.events, ...action.payload];
                state.page += 1;
                state.more = action.payload.length == 0;
            })
            .addCase(fetchMoreEventsByDestinationAsync.rejected, (state, action) => {
                state.statusMore = "failed";
                state.errorMore = action.error.message || null;
            });
    },
});

export const { reSetEvents } = eventAuthorSlice.actions;
export default eventAuthorSlice;
