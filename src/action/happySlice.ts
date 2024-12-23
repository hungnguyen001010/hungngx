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
} from "@/modules/hpvn/post-contest-entry-client";
import { CodeSandboxCircleFilled } from "@ant-design/icons";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface SubmissionState {
    submissions: ISubmission[];
    home: {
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
    more: boolean;
    voteIds: Record<string, boolean>;
    shareIds: Record<string, boolean>;
    search: ISubmissionSearch;
    submissionModel: {
        open: boolean;
        submission?: ISubmission | null;
        status: IStatus;
        comments: IComment[];
        likeIds: Record<string, boolean>;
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
    home: {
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
        status: "init",
        comments: [],
        likeIds: {},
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

export const fetchSubmissionsHomeAsync = createAsyncThunk<ISubmission[], { type: string; pageSize: number }>(
    "submissions/fetchSubmissionsHomeAsync",
    async ({ type, pageSize }, thunkApi) => {
        try {
            const search: ISubmissionSearch = {
                type: type,
                location: "",
                sort: "day",
                order: "desc",
                text: "",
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

export const fetchCommentSubmissionAsync = createAsyncThunk<IResponseState<any>, { id: string }>(
    "happy/fetchCommentSubmissionAsync",
    async ({ id }, thunkApi) => {
        try {
            const response = await getCommentByPostId(id);
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);

export const postCommentSubmissionAsync = createAsyncThunk<IResponseState<IComment>, { id: string; textComment: string; parentId: string }>(
    "happy/postCommentSubmissionAsync",
    async ({ id, textComment, parentId }, thunkApi) => {
        try {
            const response = await addCommentByPostId(id, textComment, parentId);
            if (!response || !response.commentId) {
                return thunkApi.rejectWithValue({ error: "Lỗi không xác định", status: "failed" });
            }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);

export const postLikeCommentSubmissionAsync = createAsyncThunk<IResponseState<any>, { id: string; parentId: string; like: boolean }>(
    "happy/postLikeCommentSubmissionAsync",
    async ({ id, parentId, like }, thunkApi) => {
        try {
            let response = null;
            if (like) {
                response = await postLikeComments(id);
            } else {
                response = await postUnlikeComments(id);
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
            state.submissionModel.comments = [];
            state.submissionModel.likeIds = {};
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
            .addCase(fetchSubmissionBySlugAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchSubmissionBySlugAsync.fulfilled, (state, action) => {
                state.submissionModel.open = false;
                state.submissionModel.submission = action.payload;
                state.submissionModel.comments = [];
                state.submissionModel.likeIds = {};
            })
            .addCase(fetchSubmissionBySlugAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });

        builder
            .addCase(postVoteSubmissionAsync.pending, (state, action) => {
                // console.log('find', action.meta.arg.id, state.submissions[0], state.submissions, state.submissions.find(sub => sub.submissionId == action.meta.arg.id));
                state.voteIds[action.meta.arg.id] = true;
            })
            .addCase(postVoteSubmissionAsync.fulfilled, (state, action) => {
                const voteIds = state.voteIds[action.meta.arg.id];
                const submission = state.submissions.find(sub => sub.submissionId == action.meta.arg.id);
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
                const shareIds = state.shareIds[action.meta.arg.id];
                const submission = state.submissions.find(sub => sub.submissionId == action.meta.arg.id);
                if (shareIds && submission) {
                    submission.sharedCounter++;
                }

                if (state.submissionModel.submission?.submissionId == action.meta.arg.id) {
                    state.submissionModel.submission.commentCounter++;
                }
                delete state.shareIds[action.meta.arg.id];
            })
            .addCase(postShareLinkSubmissionAsync.rejected, (state, action) => {
                delete state.shareIds[action.meta.arg.id];
            });
        builder
            .addCase(fetchCommentSubmissionAsync.pending, (state, action) => {
                state.submissionModel.status = "loading";
            })
            .addCase(fetchCommentSubmissionAsync.fulfilled, (state, action) => {
                state.submissionModel.comments = action.payload.data;
                state.submissionModel.status = "succeeded";
            })
            .addCase(fetchCommentSubmissionAsync.rejected, (state, action) => {
                state.submissionModel.comments = [];
                state.submissionModel.status = "succeeded";
            });

        builder.addCase(postCommentSubmissionAsync.fulfilled, (state, action) => {
            if (action.payload.data) {
                if (action.meta.arg.parentId) {
                    const sb = state.submissionModel.comments.find(e => e.commentId == action.meta.arg.parentId);
                    if (sb) {
                        sb.comments = [...sb.comments, action.payload.data];
                    }
                } else {
                    state.submissionModel.comments = [...state.submissionModel.comments, action.payload.data];
                }
                const submission = state.submissions.find(sub => sub.submissionId == action.payload.data.postId);
                if (submission) {
                    submission.commentCounter++;
                }
                if (state.submissionModel.submission && state.submissionModel.submission.submissionId == action.payload.data.postId) {
                    state.submissionModel.submission.commentCounter++;
                }
            }
        });

        builder
            .addCase(postLikeCommentSubmissionAsync.pending, (state, action) => {
                state.submissionModel.likeIds[action.meta.arg.id] = true;
            })
            .addCase(postLikeCommentSubmissionAsync.fulfilled, (state, action) => {
                let submission = null;
                if (action.meta.arg.parentId) {
                    const sb = state.submissionModel.comments.find(sub => sub.commentId == action.meta.arg.parentId);
                    if (sb) {
                        submission = sb.comments.find(sub => sub.commentId == action.meta.arg.id);
                    }
                } else {
                    submission = state.submissionModel.comments.find(sub => sub.commentId == action.meta.arg.id);
                }
                if (submission) {
                    submission.liked = action.meta.arg.like;
                    if (action.meta.arg.like) {
                        submission.likeCount++;
                    } else {
                        submission.likeCount--;
                    }
                    if (submission.likeCount < 0) {
                        submission.likeCount = 0;
                    }
                }
                delete state.submissionModel.likeIds[action.meta.arg.id];
            })
            .addCase(postLikeCommentSubmissionAsync.rejected, (state, action) => {
                delete state.submissionModel.likeIds[action.meta.arg.id];
            });
    },
});

export const { reSetSubmissions, setOpenLinkSubmission, setPopupSubmission } = happySlice.actions;
export default happySlice;
