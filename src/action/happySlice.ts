import { ISubmission, ISubmissionSearch } from "@/models/submission";
import { IResponseState, IStatus } from "@/models/types";
import { getSubmissions, postShareLinkSubmissions, postUnvoteSubmissions, postVoteSubmissions } from "@/modules/hpvn/post-contest-entry-client";
import { CodeSandboxCircleFilled } from "@ant-design/icons";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface SubmissionState {
    submissions: ISubmission[];
    status?: IStatus;
    error?: string | null;
    page: number;
    pageSize: number;
    more: boolean;
    voteIds: Record<string, boolean>;
    shareIds: Record<string, boolean>;
    search: ISubmissionSearch;
    submissionModel: {
        open: boolean;
        submission?: ISubmission | null;
    };
    shareModel: {
        open: boolean;
        link: string;
    };
}

const initialState: SubmissionState = {
    submissions: [],
    status: "init",
    error: null,
    page: 0,
    pageSize: 6,
    more: true,
    voteIds: {},
    shareIds: {},
    search: {
        location: "",
        type: "PHOTO",
        sort: "day",
        order: "desc",
        text: "",
    },
    shareModel: {
        open: false,
        link: "",
    },
    submissionModel: {
        open: false,
        submission: null,
    },
};

export const fetchSubmissionsAsync = createAsyncThunk<ISubmission[], { search: ISubmissionSearch; page: number; pageSize: number; more: boolean }>(
    "submissions/fetchSubmissionsByAuthorAsync",
    async ({ search, page, pageSize }, thunkApi) => {
        try {
            const data = await getSubmissions(search, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const postVoteSubmissionAsync = createAsyncThunk<IResponseState<any>, { id: string; vote: boolean }>("happy/postVoteSubmissionAsync", async ({ id, vote }, thunkApi) => {
    try {
        let response = null;
        if (vote) {
            response = await postVoteSubmissions(id);
        } else {
            response = await postUnvoteSubmissions(id);
        }
        if (response.error == -9) {
            return { status: "notfound", error: "Not found" };
        }
        if (response.error != 0) {
            return thunkApi.rejectWithValue({ error: response.message, status: "failed" });
        }
        return { status: "succeeded", data: response.data?.relation };
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
    }
});

export const postShareLinkSubmissionAsync = createAsyncThunk<IResponseState<any>, { id: string }>("happy/postShareLinkSubmissionAsync", async ({ id }, thunkApi) => {
    try {
        const response = await postShareLinkSubmissions(id);
        if (response.error == -9) {
            return { status: "notfound", error: "Not found" };
        }
        if (response.error != 0) {
            return thunkApi.rejectWithValue({ error: response.message, status: "failed" });
        }
        return { status: "succeeded", data: response.data?.relation };
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
    }
});

const happySlice = createSlice({
    name: "happySlice",
    initialState,
    reducers: {
        reSetSubmissions: (state, action) => {
            state.submissions = [];
            state.page = 0;
            state.search = { ...action.payload };
        },
        setOpenLinkSubmission: (state, action) => {
            state.shareModel.open = action.payload?.open;
            state.shareModel.link = action.payload?.link;
        },
        setPopupSubmission: (state, action) => {
            state.submissionModel.open = action.payload?.open;
            state.submissionModel.submission = action.payload?.submission;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchSubmissionsAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchSubmissionsAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (action.meta.arg.more) {
                    state.submissions = [...state.submissions, ...action.payload];
                    state.page += 1;
                } else {
                    state.submissions = action.payload;
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload.length != 0 && action.payload.length == action.meta.arg.pageSize;
            })
            .addCase(fetchSubmissionsAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });

        builder
            .addCase(postVoteSubmissionAsync.pending, (state, action) => {
                // console.log('find', action.meta.arg.id, state.submissions[0], state.submissions, state.submissions.find(sub => sub.submissionId == action.meta.arg.id));
                state.voteIds[action.meta.arg.id] = true;
            })
            .addCase(postVoteSubmissionAsync.fulfilled, (state, action) => {
                let voteIds = state.voteIds[action.meta.arg.id];
                let submission = state.submissions.find(sub => sub.submissionId == action.meta.arg.id);
                if (voteIds && submission) {
                    submission.voted = action.meta.arg.vote;
                    if (action.meta.arg.vote) {
                        submission.voteCounter++;
                    } else {
                        submission.voteCounter--;
                    }
                    if (submission.voteCounter < 0) {
                        submission.voteCounter = 0;
                    }
                }
                delete state.voteIds[action.meta.arg.id];
            })
            .addCase(postVoteSubmissionAsync.rejected, (state, action) => {
                delete state.voteIds[action.meta.arg.id];
            });

        builder
            .addCase(postShareLinkSubmissionAsync.pending, (state, action) => {
                // console.log('find', action.meta.arg.id, state.submissions[0], state.submissions, state.submissions.find(sub => sub.submissionId == action.meta.arg.id));
                state.shareIds[action.meta.arg.id] = true;
            })
            .addCase(postShareLinkSubmissionAsync.fulfilled, (state, action) => {
                let shareIds = state.shareIds[action.meta.arg.id];
                let submission = state.submissions.find(sub => sub.submissionId == action.meta.arg.id);
                if (shareIds && submission) {
                    submission.sharedCounter++;
                }
                delete state.shareIds[action.meta.arg.id];
            })
            .addCase(postShareLinkSubmissionAsync.rejected, (state, action) => {
                delete state.shareIds[action.meta.arg.id];
            });
    },
});

export const { reSetSubmissions, setOpenLinkSubmission, setPopupSubmission } = happySlice.actions;
export default happySlice;
