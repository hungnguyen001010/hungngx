import { IAuthor } from "@/models/author";
import { IStatus } from "@/models/types";
import { getAllFigureClient } from "@/modules/authors/get-author-client";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface FigureState {
    figures: IAuthor[];
    status?: IStatus;
}

const initialState: FigureState = {
    figures: [] as IAuthor[],
    status: "init",
};

export const fetchAllFigureAsync = createAsyncThunk<IAuthor[]>("figures/fetchAllFigureAsync", async (_, thunkApi) => {
    try {
        const data = await getAllFigureClient();
        return data;
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data });
    }
});

const figureSlice = createSlice({
    name: "figures",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchAllFigureAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchAllFigureAsync.fulfilled, (state, action) => {
                state.figures = action.payload;
                state.status = "succeeded";
            })
            .addCase(fetchAllFigureAsync.rejected, (state, action) => {
                state.status = "failed";
            });
    },
});

export default figureSlice;
