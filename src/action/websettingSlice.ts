import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { IAuthor } from '../models/author';
import { IResponseState, IStatus } from '../models/types';
import { IWebSetting } from '../models/websetting';
// import { webSettingServices } from '../services/websetting-service';

interface WebSettingState {
    webSetting: IWebSetting;
    status?: IStatus;
    error?: string | null;
}

const initialState: WebSettingState = {
    status: 'init',
    error: '',
    webSetting: { lang_default: 'vi', heroEvents: [], footerEvents: [] },
};
export const fetchSettingAsync = createAsyncThunk<IResponseState<IWebSetting>, {}>(
    'setting/fetchSettingAsync',
    async ({ }, thunkApi) => {
        try {
            // const response = await webSettingServices.fetchAllSetting();
            // if (response.error == -9 || response.error == -18) {
            //     return { status: 'notfound' }
            // }
            // if (response.error != 0) {
            //     return thunkApi.rejectWithValue({ error: response.message });
            // }
            // return { status: 'succeeded', data: response.data?.user };
            return thunkApi.rejectWithValue({ error: '' });
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const webSettingSlice = createSlice({
    name: 'webSetting',
    initialState,
    reducers: {
        setStatusError: (state) => {
            state.status = 'failed';
            state.error = 'Failed';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSettingAsync.pending, (state) => {
                state.status = 'loading';
                state.error = '';
            })
            .addCase(fetchSettingAsync.fulfilled, (state, action) => {
                if (action.payload && action.payload.data) {
                    state.webSetting = action.payload.data;
                    state.status = action.payload.status;
                } else if (action.payload) {
                    state.status = action.payload.status;
                    state.error = 'Error';
                } else {
                    state.status = 'failed';
                    state.error = 'Failed';
                }
            })
            .addCase(fetchSettingAsync.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || null;
            })
    },
});
export const { setStatusError } = webSettingSlice.actions;

export default webSettingSlice;
