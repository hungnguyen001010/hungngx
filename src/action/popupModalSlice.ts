import { createSlice } from "@reduxjs/toolkit";

interface PopupModalState {
    loginModal: {
        open: boolean;
        link: string;
    };
    shareLinkModal: {
        open: boolean;
        link: string;
        hashtag: string[];
    };
}

const initialState: PopupModalState = {
    loginModal: {
        open: false,
        link: "",
    },
    shareLinkModal: {
        open: false,
        link: "",
        hashtag: [],
    },
};

const popupModalSlice = createSlice({
    name: "popupModalSlice",
    initialState,
    reducers: {
        popupLoginSubmission: (state, action) => {
            state.loginModal.open = action.payload?.open;
            state.loginModal.link = action.payload?.link;
        },
        popupShareLink: (state, action) => {
            state.shareLinkModal.open = action.payload?.open;
            state.shareLinkModal.link = action.payload?.link;
            state.shareLinkModal.hashtag = action.payload?.hashtag;
        },
    },
    extraReducers: builder => { },
});

export const { popupLoginSubmission, popupShareLink } = popupModalSlice.actions;

export default popupModalSlice;
