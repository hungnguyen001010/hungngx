import { IEventDetail } from "@/models/event";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IRelation } from "@/models/author";
import { IResponseState, IStatus } from "@/models/types";
import { fetchRelationInfoByAuthorId, postRelationFollowByAuthorId, postRelationUnfollowByAuthorId } from "@/modules/auth/relation-author";
import { IComment } from "@/models/comment";
import { addCommentByPostId, getCommentByMe, getCommentByPostId, postLikeComments, postUnlikeComments } from "@/modules/comment/get-comment-client";
import { ListCommentResponse } from "@/app/interfaces/api-response/api-response";

interface IPostCommentState {
    comments: IComment[];
    commentCounter: number;
    status?: IStatus;
    error?: string | null;
}

interface MapCommentState {
    records: Record<string, IPostCommentState>;
    status?: IStatus;
    error?: string | null;
    comments: IComment[];
}

const initialState: MapCommentState = {
    status: "init",
    comments: [],
    error: "",
    records: {},
};

export const fetchCommentByMeAsync = createAsyncThunk<IResponseState<ListCommentResponse>, {}>(
    "comment/fetchCommentByMeAsync",
    async ({ }, thunkApi) => {
        try {
            const response = await getCommentByMe(0, 40);
            if (response == null) {
                return thunkApi.rejectWithValue({ error: "Error", status: "failed" });
            }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);


export const fetchCommentSubmissionAsync = createAsyncThunk<IResponseState<ListCommentResponse>, { id: string; type: string }>(
    "comment/fetchCommentSubmissionAsync",
    async ({ id, type }, thunkApi) => {
        try {
            const response = await getCommentByPostId(id, type);
            if (response == null) {
                return thunkApi.rejectWithValue({ error: "Error", status: "failed" });
            }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);

export const postCommentSubmissionAsync = createAsyncThunk<IResponseState<IComment>, { id: string; type: string; textComment: string; parentId: string }>(
    "comment/postCommentSubmissionAsync",
    async ({ id, type, textComment, parentId }, thunkApi) => {
        try {
            const response = await addCommentByPostId(id, type, textComment, parentId);
            if (!response || !response.commentId) {
                return thunkApi.rejectWithValue({ error: "Lỗi không xác định", status: "failed" });
            }
            return { status: "succeeded", data: response };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
        }
    },
);

export const postLikeCommentSubmissionAsync = createAsyncThunk<
    IResponseState<any>,
    { id: string; type: string; commentId: string; parentId: string; like: boolean }
>("comment/postLikeCommentSubmissionAsync", async ({ id, type, commentId, parentId, like }, thunkApi) => {
    try {
        let response = null;
        if (like) {
            response = await postLikeComments(commentId);
        } else {
            response = await postUnlikeComments(commentId);
        }
        if (response.error == -9) {
            return { status: "notfound", error: "Not found" };
        }
        if (response.error != 0) {
            return thunkApi.rejectWithValue({ error: response.message, status: "failed" });
        }
        return { status: "succeeded", data: true };
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
    }
});

const commentSlice = createSlice({
    name: "comment",
    initialState,
    reducers: {
        setStatusError: state => {
            state.status = "failed";
            state.error = "Failed";
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchCommentByMeAsync.pending, (state, action) => {
                state.status = 'loading';
            })
            .addCase(fetchCommentByMeAsync.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.comments = action.payload.data?.listComment;
            })
            .addCase(fetchCommentByMeAsync.rejected, (state, action) => {
                state.status = 'failed';
            });
        builder
            .addCase(fetchCommentSubmissionAsync.pending, (state, action) => {
                state.records[action.meta.arg.id] = {
                    comments: [],
                    status: "loading",
                    error: null,
                    commentCounter: 0,
                };
            })
            .addCase(fetchCommentSubmissionAsync.fulfilled, (state, action) => {
                state.records[action.meta.arg.id] = {
                    comments: action.payload.data.comments,
                    status: "succeeded",
                    error: null,
                    commentCounter: action.payload.data.totalComment,
                };
            })
            .addCase(fetchCommentSubmissionAsync.rejected, (state, action) => {
                state.records[action.meta.arg.id] = {
                    comments: [],
                    status: "failed",
                    error: "Failed",
                    commentCounter: 0,
                };
            });
        builder.addCase(postCommentSubmissionAsync.fulfilled, (state, action) => {
            // if (!action.payload.data || state.records[action.meta.arg.id]?.status != "succeeded") {
            //     return;
            // }

            // if (action.meta.arg.parentId) {
            //     const sb = state.records[action.meta.arg.id]?.comments?.find(e => e.commentId == action.meta.arg.parentId);
            //     if (sb) {
            //         if (!sb.comments) {
            //             sb.comments = [];
            //         }
            //         sb.comments.push(action.payload.data);
            //     }
            // } else {
            //     state.records[action.meta.arg.id].comments.push(action.payload.data);
            // }
            // state.records[action.meta.arg.id].commentCounter++;
        });

        builder.addCase(postLikeCommentSubmissionAsync.fulfilled, (state, action) => {
            if (!action.payload.data || state.records[action.meta.arg.id]?.status != "succeeded") {
                return;
            }
            const record = state.records[action.meta.arg.id];
            let submission: IComment = null;

            if (action.meta.arg.parentId) {
                const sb = record.comments?.find(rec => rec.commentId == action.meta.arg.parentId);
                if (sb) {
                    submission = sb.comments.find(rec => rec.commentId == action.meta.arg.commentId);
                }
            } else {
                submission = record.comments?.find(rec => rec.commentId == action.meta.arg.commentId);
            }

            if (!submission) {
                return;
            }
            submission.liked = action.meta.arg.like;
            if (action.meta.arg.like) {
                submission.likeCount++;
            } else {
                submission.likeCount--;
            }
            if (submission.likeCount < 0) {
                submission.likeCount = 0;
            }
        });
    },
});
export const { setStatusError } = commentSlice.actions;

export default commentSlice;
