import { IEvent, IEventDetail } from "@/models/event";
import { IStatus } from "@/models/types";
import { getEventsByDate } from "@/modules/events/get-event-client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface DocState {
    url: string
    name: string
    error: string
    type: string
    contentType: string
    loading: boolean
    open: boolean
    search: string
    category: string
}

const initialState: DocState = {
    url: "",
    name: "",
    error: "",
    type: "",
    contentType: "",
    loading: false,
    open: false,
    search: "",
    category: "",
};

const docViewerSlice = createSlice({
    name: "docViewerSlice",
    initialState,
    reducers: {
        openDoc: (state, action) => {
            let url = action.payload?.url
            if (action.payload?.type?.includes("pdf")) {
                url = "https://archive.vietnam.vn/wp-viewer-pdf.php?url=" + encodeURIComponent(url);
                state.type = "PDF";
            } else {
                url = "https://view.officeapps.live.com/op/embed.aspx?src=" + encodeURIComponent(url);
                state.type = "DOCX";
            }
            state.url = url;
            state.name = action.payload?.name;
            state.contentType = action.payload?.type;
            // state.loading = true;
            state.open = true;
        },
        doneDoc: (state, action) => {
            if (state.url == action.payload?.url) {
                state.loading = false;
            }
        },
        closeDoc: (state) => {
            state.url = "";
            state.name = "";
            state.open = false;
        },
        changeSearch: (state, action) => {
            state.category = action.payload.category;
            state.search = action.payload.search;
        }
    },
    extraReducers: builder => {

    },
});

export const { openDoc, doneDoc, closeDoc, changeSearch } = docViewerSlice.actions;
export default docViewerSlice;
