import { ICategory } from "@/models/category";
import { IStatus } from "@/models/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { categoryServices } from '@/services/category-service';

interface CategoryState {
    category: ICategory;
    status?: IStatus;
    error?: string | null;
}

const initialState: CategoryState = {
    category: {
        categoryId: "",
        label: "",
        slug: "",
        parentCategoryId: 0,
        orderId: 0,
        referenceType: "",
    } as ICategory,
    status: "init",
    error: null,
};

export const fetchAllCategories = createAsyncThunk("category/fetchAllCategories", async (_, thunkApi) => {
    try {
        // const data = await categoryServices.fetchAllCategories();
        // return data?.listNewsPage;
        return [];
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data });
    }
});

export const fetchCategoryBySlugAsync = createAsyncThunk<ICategory, { slug: string }>("category/fetchCategoryBySlug", async ({ slug }, thunkApi) => {
    try {
        // const data = await categoryServices.fetchCategoryBySlugAsync(slug);
        // console.log('fetchCategoryBySlugAsync: ', data?.data);
        // return data?.data.category;
        return null;
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data });
    }
});

const categorySlice = createSlice({
    name: "category",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchAllCategories.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchAllCategories.fulfilled, (state, action) => {
                state.status = "succeeded";
                // state.category = action.payload;
            })
            .addCase(fetchAllCategories.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });

        builder
            .addCase(fetchCategoryBySlugAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchCategoryBySlugAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.category = action.payload;
            })
            .addCase(fetchCategoryBySlugAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
    },
});

export default categorySlice;
