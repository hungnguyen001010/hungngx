import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IAuthor } from "@/models/author";
import { IResponseState, IStatus } from "@/models/types";
import { fetchProfile, postUpdateProfile } from "@/modules/auth/get-me";

interface UserState {
    profile: IAuthor;
    status?: IStatus;
    statusUpdate?: IStatus;
    error?: string | null;
    statusLogin?: IStatus;
}

const initialState: UserState = {
    status: "init",
    error: "",
    profile: { userId: 0, authorId: 0, slug: "", avatarUrl: "", displayName: "", userName: "" },
};

export const fetchProfileAsync = createAsyncThunk<IResponseState<IAuthor>, { token: string }>("user/fetchProfileAsync", async ({ token }, thunkApi) => {
    try {
        const response = await fetchProfile(token);
        if (response.error == -9 || response.error == -18) {
            return { status: "notfound" };
        }
        if (response.error != 0) {
            return thunkApi.rejectWithValue({ error: response.message });
        }

        // response.data.user.avatarUrl = "https://media.techcity.cloud/vietnam.vn/2023/07/tienphong.vn_.png";
        return { status: "succeeded", data: response.data?.user };
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data });
    }
});

export const postProfileInfoAsync = createAsyncThunk<IResponseState<IAuthor>, { profile: IAuthor }>(
    "user/postProfileInfoAsync",
    async ({ profile }, thunkApi) => {
        try {
            console.log("profile", profile);
            const response = await postUpdateProfile(profile);
            if (response.error == -9 || response.error == -18) {
                return { status: "notfound" };
            }
            if (response.error != 0) {
                return thunkApi.rejectWithValue({ error: response.message });
            }
            return { status: "succeeded", data: response.data?.user };
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setStatusError: state => {
            state.status = "failed";
            state.error = "Failed";
        },
        setAvatar: (state, action) => {
            state.profile.avatar = action.payload.avatar;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchProfileAsync.pending, state => {
                state.status = "loading";
                state.error = "";
            })
            .addCase(fetchProfileAsync.fulfilled, (state, action) => {
                if (action.payload && action.payload.data) {
                    state.profile = action.payload.data;
                    state.status = action.payload.status;
                } else if (action.payload) {
                    state.status = action.payload.status;
                    state.error = "Error";
                } else {
                    state.status = "failed";
                    state.error = "Failed";
                }
            })
            .addCase(fetchProfileAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(postProfileInfoAsync.pending, state => {
                state.statusUpdate = "loading";
                state.error = "";
            })
            .addCase(postProfileInfoAsync.fulfilled, (state, action) => {
                if (action.payload && action.payload.data) {
                    if (!state.profile) {
                        state.profile = action.payload.data;
                    } else {
                        state.profile.info = action.payload.data?.info;
                        state.profile.displayName = action.payload.data?.displayName;
                    }
                    state.statusUpdate = action.payload.status;
                } else if (action.payload) {
                    state.statusUpdate = action.payload.status;
                    state.error = "Error";
                } else {
                    state.statusUpdate = "failed";
                    state.error = "Failed";
                }
            })
            .addCase(postProfileInfoAsync.rejected, (state, action) => {
                state.statusUpdate = "failed";
                state.error = action.error.message || null;
            });
    },
});
export const { setStatusError, setAvatar } = userSlice.actions;

export default userSlice;
