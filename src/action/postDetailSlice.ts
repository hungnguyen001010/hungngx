import { IPostDetail } from "@/models/post";
import { IResponseState, IStatus } from "@/models/types";
import { setViewPostById, getPostBySlug } from "@/modules/pages/get-post-client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface PostDetailState {
    status?: IStatus;
    statusMore?: IStatus;
    error?: string | null;
    errorMore?: string | null;
}

const initialState: PostDetailState = {
    status: "init",
    error: null,
    statusMore: "init",
    errorMore: null,
};

export const getPostAsync = createAsyncThunk<IResponseState<boolean>, { slug: string }>("post/getPostAsync", async ({ slug }, thunkApi) => {
    try {
        const response = await setViewPostById(slug);
        if (!response) {
            return { status: "notfound", error: "Not found" };
        }

        return { status: "succeeded", data: response };
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data, status: "failed" });
    }
});

// export const postFollowPostAsync = createAsyncThunk<IResponseState<any>, { id: string }>(
// 	'post/postFollowPostAsync',
// 	async ({ id }, thunkApi) => {
// 		try {
// 			const response = await postFollowPost(id);
// 			console.log('response', response);
// 			if (response.error == -9) {
// 				return { status: 'notfound', error: 'Not found' }
// 			}
// 			if (response.error != 0) {
// 				return thunkApi.rejectWithValue({ error: response.message, status: 'failed' });
// 			}
// 			return { status: 'succeeded', data: response.data?.relation };
// 		} catch (err: any) {
// 			return thunkApi.rejectWithValue({ error: err.data, status: 'failed' });
// 		}
// 	},
// );

// export const postUnfollowPostAsync = createAsyncThunk<IResponseState<any>, { id: string }>(
// 	'post/postUnfollowPostAsync',
// 	async ({ id }, thunkApi) => {
// 		try {
// 			const response = await postUnfollowPost(id);
// 			console.log('response', response);
// 			if (response.error == -9) {
// 				return { status: 'notfound' }
// 			}
// 			if (response.error != 0) {
// 				return thunkApi.rejectWithValue({ error: response.message });
// 			}
// 			return { status: 'succeeded' };
// 		} catch (err: any) {
// 			return thunkApi.rejectWithValue({ error: err.data });
// 		}
// 	},
// );

const postDetailSlice = createSlice({
    name: "postDetails",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(getPostAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(getPostAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
            })
            .addCase(getPostAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });

        // builder
        // 	.addCase(postFollowPostAsync.pending, (state) => {
        // 		state.statusMore = 'loading';
        // 	}).addCase(postFollowPostAsync.fulfilled, (state, action) => {
        // 		state.statusMore = 'succeeded';
        // 		state.postDetail.followerCount += 1;
        // 		state.postDetail.followed = true;
        // 	}).addCase(postFollowPostAsync.rejected, (state, action) => {
        // 		state.statusMore = 'failed';
        // 		state.errorMore = action.error.message || null;
        // 	});
        // builder
        // 	.addCase(postUnfollowPostAsync.pending, (state) => {
        // 		state.statusMore = 'loading';
        // 	}).addCase(postUnfollowPostAsync.fulfilled, (state, action) => {
        // 		state.statusMore = 'succeeded';
        // 		state.postDetail.followerCount -= 1;
        // 		state.postDetail.followed = false;
        // 	}).addCase(postUnfollowPostAsync.rejected, (state, action) => {
        // 		state.statusMore = 'failed';
        // 		state.errorMore = action.error.message || null;
        // 	});
    },
});

export default postDetailSlice;
