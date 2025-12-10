import { IComment } from "@/models/comment";
import { ISubmission, ISubmissionSearch } from "@/models/submission";
import { IResponseState, IStatus } from "@/models/types";
import { addCommentByPostId, getCommentByPostId, postLikeComments, postUnlikeComments } from "@/modules/comment/get-comment-client";
import {
    getSubmissionBySlug,
    getSubmissions,
    postShareLinkSubmissions,
    postUnvoteSubmissions,
    postVoteSubmissions,
    viewSubmissionBySlug,
} from "@/modules/hpvn/post-contest-entry-client";
import { CodeSandboxCircleFilled } from "@ant-design/icons";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface SubmissionState {
    submissions: ISubmission[];
    home: {
        NEW: {
            status?: IStatus;
            submissions: ISubmission[];
        };
        PHOTO: {
            status?: IStatus;
            submissions: ISubmission[];
        };
        VIDEO: {
            status?: IStatus;
            submissions: ISubmission[];
        };
        PHOTO_ALBUM: {
            status?: IStatus;
            submissions: ISubmission[];
        };
    };
    status?: IStatus;
    error?: string | null;
    page: number;
    pageSize: number;
    total?: number;
    more: boolean;
    voteIds: Record<string, boolean>;
    shareIds: Record<string, boolean>;
    searchStatus: IStatus;
    search: ISubmissionSearch;
    submissionModel: {
        open: boolean;
        submission?: ISubmission | null;
        status: IStatus;
        comments: IComment[];
        likeIds: Record<string, boolean>;
        enablePhotoNavigation: boolean;
    };
    related?: {
        author: {
            status?: IStatus;
            submissions: ISubmission[];
        };
        location: {
            status?: IStatus;
            submissions: ISubmission[];
        };
        other: {
            status?: IStatus;
            submissions: ISubmission[];
        };
    };
}

const initialState: SubmissionState = {
    submissions: [],
    status: "init",
    error: null,
    page: 0,
    pageSize: 6,
    total: 0,
    more: true,
    voteIds: {},
    shareIds: {},
    home: {
        NEW: {
            status: "init",
            submissions: [],
        },
        PHOTO: {
            status: "init",
            submissions: [],
        },
        VIDEO: {
            status: "init",
            submissions: [],
        },
        PHOTO_ALBUM: {
            status: "init",
            submissions: [],
        },
    },
    searchStatus: "init",
    search: {
        location: "",
        type: "PHOTO",
        sort: "random",
        order: "desc",
        text: "",
        home: 0,
        eventId: "b947611fcc2f41d28c6770428aae4c67",
        random: new Date().getTime() % 10000,
    },
    submissionModel: {
        open: false,
        submission: null,
        status: "init",
        comments: [],
        likeIds: {},
        enablePhotoNavigation: true,
    },
    related: {
        author: {
            status: "init",
            submissions: [],
        },
        location: {
            status: "init",
            submissions: [],
        },
        other: {
            status: "init",
            submissions: [],
        },
    },
};

export const fetchRelatedSubmissionsAsync = createAsyncThunk<
    ISubmission[],
    {
        search: ISubmissionSearch;
        type: "author" | "location" | "other";
        page: number;
        pageSize: number;
    }
>("submissions/fetchRelatedSubmissionsAsync", async ({ search, page, pageSize }, thunkApi) => {
    try {
        const data = await getSubmissions(search, page, pageSize);
        return data;
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data });
    }
});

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

export const fetchSubmissionsHomeAsync = createAsyncThunk<ISubmission[], { type: string; pageSize: number; eventId: string; home: number }>(
    "submissions/fetchSubmissionsHomeAsync",
    async ({ type, pageSize, eventId, home }, thunkApi) => {
        try {
            const search: ISubmissionSearch = {
                type: type == "NEW" ? "PHOTO" : type,
                location: "",
                sort: "random",
                order: "desc",
                text: "",
                home: home,
                eventId: eventId,
                random: new Date().getTime() % 10000,
            };
            const data = await getSubmissions(search, 0, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchSubmissionBySlugAsync = createAsyncThunk<ISubmission, { slug: string }>(
    "submissions/fetchSubmissionBySlugAsync",
    async ({ slug }, thunkApi) => {
        try {
            const data = await getSubmissionBySlug(slug);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchSubmissionByTrackingAsync = createAsyncThunk<boolean, { slug: string }>(
    "submissions/fetchSubmissionByTrackingAsync",
    async ({ slug }, thunkApi) => {
        try {
            const data = await viewSubmissionBySlug(slug);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const postVoteSubmissionAsync = createAsyncThunk<IResponseState<any>, { id: string; vote: boolean }>(
    "happy/postVoteSubmissionAsync",
    async ({ id, vote }, thunkApi) => {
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
    },
);

export const postShareLinkSubmissionAsync = createAsyncThunk<IResponseState<any>, { id: string }>(
    "happy/postShareLinkSubmissionAsync",
    async ({ id }, thunkApi) => {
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
    },
);

const happySlice = createSlice({
    name: "happySlice",
    initialState,
    reducers: {
        reSetSubmissions: (state, action) => {
            state.submissions = [];
            state.page = 0;
            state.total = 0;
            state.search = { ...action.payload };
            if (state.search) {
                if (state.search?.sort == "random") {
                    state.search.random = new Date().getTime() % 10000;
                } else {
                    state.search.random = 0;
                }
            }
        },
        initSearchSubmissions: (state, action) => {
            state.submissions = [];
            state.page = 0;
            state.search = { ...action.payload };
            state.searchStatus = "succeeded";
            if (state.search) {
                if (state.search?.sort == "random") {
                    state.search.random = new Date().getTime() % 10000;
                } else {
                    state.search.random = 0;
                }
            }
        },
        setPopupSubmission: (state, action) => {
            state.submissionModel.open = action.payload?.open;
            state.submissionModel.submission = action.payload?.submission;
            state.submissionModel.enablePhotoNavigation = action.payload?.enablePhotoNavigation ?? true;
            state.submissionModel.comments = [];
            state.submissionModel.likeIds = {};
        },
        setEnablePhotoNavigation: (state, action) => {
            state.submissionModel.enablePhotoNavigation = action.payload;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchSubmissionsHomeAsync.pending, (state, action) => {
                state.home[action.meta.arg.type].status = "loading";
            })
            .addCase(fetchSubmissionsHomeAsync.fulfilled, (state, action) => {
                state.home[action.meta.arg.type].status = "succeeded";
                state.home[action.meta.arg.type].submissions = action.payload;
            })
            .addCase(fetchSubmissionsHomeAsync.rejected, (state, action) => {
                state.home[action.meta.arg.type].status = "failed";
            });

        builder
            .addCase(fetchSubmissionsAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchSubmissionsAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (action.meta.arg.more) {
                    state.submissions = [...state.submissions, ...action.payload];
                    state.page += 1;
                    state.total += action.payload.length;
                } else {
                    state.submissions = action.payload;
                    state.page = action.meta.arg.page + 1;
                    state.total += action.payload.length;
                }
                state.more = action.payload.length != 0 && action.payload.length == action.meta.arg.pageSize;
            })
            .addCase(fetchSubmissionsAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });

        builder
            .addCase(fetchSubmissionBySlugAsync.pending, state => {
                state.submissionModel.status = "loading";
            })
            .addCase(fetchSubmissionBySlugAsync.fulfilled, (state, action) => {
                state.submissionModel.open = false;
                state.submissionModel.submission = action.payload;
                state.submissionModel.comments = [];
                state.submissionModel.likeIds = {};
                state.submissionModel.status = "succeeded";
            })
            .addCase(fetchSubmissionBySlugAsync.rejected, (state, action) => {
                state.submissionModel.status = "failed";
                state.error = action.error.message || null;
            });

        builder
            .addCase(postVoteSubmissionAsync.pending, (state, action) => {
                // console.log('find', action.meta.arg.id, state.submissions[0], state.submissions, state.submissions.find(sub => sub.submissionId == action.meta.arg.id));
                state.voteIds[action.meta.arg.id] = true;
            })
            .addCase(postVoteSubmissionAsync.fulfilled, (state, action) => {
                const voteIds = state.voteIds[action.meta.arg.id];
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
                submission = state.home.NEW?.submissions.find(sub => sub.submissionId == action.meta.arg.id);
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
                submission = state.home.PHOTO?.submissions.find(sub => sub.submissionId == action.meta.arg.id);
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
                submission = state.home.VIDEO?.submissions.find(sub => sub.submissionId == action.meta.arg.id);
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
                submission = state.home.PHOTO_ALBUM?.submissions.find(sub => sub.submissionId == action.meta.arg.id);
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
                if (voteIds && state.submissionModel.submission?.submissionId == action.meta.arg.id) {
                    state.submissionModel.submission.voted = action.meta.arg.vote;
                    if (action.meta.arg.vote) {
                        state.submissionModel.submission.voteCounter++;
                    } else {
                        state.submissionModel.submission.voteCounter--;
                    }
                    if (state.submissionModel.submission.voteCounter < 0) {
                        state.submissionModel.submission.voteCounter = 0;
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
                const shareIds = state.shareIds[action.meta.arg.id];
                const submission = state.submissions.find(sub => sub.submissionId == action.meta.arg.id);
                if (shareIds && submission) {
                    submission.sharedCounter++;
                }

                if (state.submissionModel.submission?.submissionId == action.meta.arg.id) {
                    state.submissionModel.submission.sharedCounter++;
                }
                delete state.shareIds[action.meta.arg.id];
            })
            .addCase(postShareLinkSubmissionAsync.rejected, (state, action) => {
                delete state.shareIds[action.meta.arg.id];
            });

        builder
            .addCase(fetchRelatedSubmissionsAsync.pending, (state, action) => {
                state.related[action.meta.arg.type].status = "loading";
            })
            .addCase(fetchRelatedSubmissionsAsync.fulfilled, (state, action) => {
                state.related[action.meta.arg.type].status = "succeeded";
                state.related[action.meta.arg.type].submissions = action.payload;
            })
            .addCase(fetchRelatedSubmissionsAsync.rejected, (state, action) => {
                state.related[action.meta.arg.type].status = "failed";
            });
    },
});

export const { initSearchSubmissions, reSetSubmissions, setPopupSubmission, setEnablePhotoNavigation } = happySlice.actions;
export default happySlice;
