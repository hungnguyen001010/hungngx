import { createSlice } from "@reduxjs/toolkit";

interface PopupModalState {
    loginModal: {
        open: boolean;
        link: string;
    };
    shareLinkModal: {
        open: boolean;
        link: string;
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
        },
    },
    extraReducers: builder => {},
});

export const { popupLoginSubmission, popupShareLink } = popupModalSlice.actions;

export default popupModalSlice;
