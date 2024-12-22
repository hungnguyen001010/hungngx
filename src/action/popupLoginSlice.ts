import { IComment } from "@/models/comment";
import { ISubmission, ISubmissionSearch } from "@/models/submission";
import { IResponseState, IStatus } from "@/models/types";
import { addCommentByPostId, getCommentByPostId, postLikeComments, postUnlikeComments } from "@/modules/comment/get-comment-client";
import { getSubmissionBySlug, getSubmissions, postShareLinkSubmissions, postUnvoteSubmissions, postVoteSubmissions } from "@/modules/hpvn/post-contest-entry-client";
import { CodeSandboxCircleFilled } from "@ant-design/icons";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface PopupLoginState {
    open: boolean;
    link: string;
}

const initialState: PopupLoginState = {
    open: false,
    link: "",
};

const popupLoginSlice = createSlice({
    name: "popupLoginSlice",
    initialState,
    reducers: {
        popupLoginSubmission: (state, action) => {
            state.open = action.payload?.open;
            state.link = action.payload?.link;
        },
    },
    extraReducers: builder => {

    },
});

export const { popupLoginSubmission } = popupLoginSlice.actions;
export default popupLoginSlice;
