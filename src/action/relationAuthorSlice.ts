import { IEventDetail } from '@/models/event';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { IRelation } from '@/models/author';
import { IResponseState, IStatus } from '@/models/types';
import { fetchRelationInfoByAuthorId, postRelationFollowByAuthorId, postRelationUnfollowByAuthorId } from '@/modules/auth/relation-author';

interface MapRelationState {
  relations: Record<number, IRelation>;
  status?: IStatus;
  error?: string | null;
}

const initialState: MapRelationState = {
  status: 'init',
  error: '',
  relations: {},
};
export const fetchRelationAuthorEventAsync = createAsyncThunk<IResponseState<IRelation>, { id: number }>(
  'relation/fetchRelationAuthorEventAsync',
  async ({ id }, thunkApi) => {
    try {
      const response = await fetchRelationInfoByAuthorId(id);
      console.log('response', response);
      if (response.error == -9) {
        return { success: false, status: 'notfound', error: 'Not found' }
      }
      if (response.error != 0) {
        return thunkApi.rejectWithValue({ error: response.message });
      }
      return { success: true, status: 'succeeded', data: response.data?.relation };
    } catch (err: any) {
      return thunkApi.rejectWithValue({ error: err.data, status: 'failed' });
    }
  },
);

export const postRelationFollowByAuthorIdAsync = createAsyncThunk<IResponseState<any>, { id: number }>(
  'relation/postRelationFollowByAuthorIdAsync',
  async ({ id }, thunkApi) => {
    try {
      const response = await postRelationFollowByAuthorId(id);
      console.log('response', response);
      if (response.error == -9) {
        return { status: 'notfound', error: 'Not found' }
      }
      if (response.error != 0) {
        return thunkApi.rejectWithValue({ error: response.message, status: 'failed' });
      }
      return { status: 'succeeded', data: response.data?.relation };
    } catch (err: any) {
      return thunkApi.rejectWithValue({ error: err.data, status: 'failed' });
    }
  },
);



export const postRelationUnfollowByAuthorIdAsync = createAsyncThunk<IResponseState<any>, { id: number }>(
  'relation/postRelationUnfollowByAuthorIdAsync',
  async ({ id }, thunkApi) => {
    try {
      const response = await postRelationUnfollowByAuthorId(id);
      console.log('response', response);
      if (response.error == -9) {
        return { status: 'notfound' }
      }
      if (response.error != 0) {
        return thunkApi.rejectWithValue({ error: response.message });
      }
      return { status: 'succeeded' };
    } catch (err: any) {
      return thunkApi.rejectWithValue({ error: err.data });
    }
  },
);


const relationSlice = createSlice({
  name: 'relation',
  initialState,
  reducers: {
    setStatusError: (state) => {
      state.status = 'failed';
      state.error = 'Failed';
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRelationAuthorEventAsync.pending, (state) => {
        state.status = 'loading';
        state.error = '';
      })
      .addCase(fetchRelationAuthorEventAsync.fulfilled, (state, action) => {
        if (action.payload && action.payload.data) {
          state.relations[action.meta.arg.id] = action.payload.data;
          state.status = action.payload.status;
        } else if (action.payload) {
          state.status = action.payload.status;
          state.error = 'Error';
        } else {
          state.status = 'failed';
          state.error = 'Failed';
        }
      })
      .addCase(fetchRelationAuthorEventAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
      .addCase(postRelationFollowByAuthorIdAsync.pending, (state) => {
        state.status = 'loading';
        state.error = '';
      })
      .addCase(postRelationFollowByAuthorIdAsync.fulfilled, (state, action) => {
        if (action.payload && action.payload.status == 'succeeded') {
          state.relations[action.meta.arg.id].followerCount += 1;
          state.relations[action.meta.arg.id].followed = true;
          state.status = action.payload.status;
        } else if (action.payload) {
          state.status = action.payload.status;
          state.error = 'Error';
        } else {
          state.status = 'failed';
          state.error = 'Failed';
        }
      })
      .addCase(postRelationFollowByAuthorIdAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
      .addCase(postRelationUnfollowByAuthorIdAsync.pending, (state) => {
        state.status = 'loading';
        state.error = '';
      })
      .addCase(postRelationUnfollowByAuthorIdAsync.fulfilled, (state, action) => {
        if (action.payload && action.payload.status == 'succeeded') {
          state.relations[action.meta.arg.id].followerCount -= 1;
          state.relations[action.meta.arg.id].followed = false;
          if (state.relations[action.meta.arg.id].followerCount < 0) {
            state.relations[action.meta.arg.id].followerCount = 0;
          }
          state.status = action.payload.status;
        } else if (action.payload) {
          state.status = action.payload.status;
          state.error = 'Error';
        } else {
          state.status = 'failed';
          state.error = 'Failed';
        }
      })
      .addCase(postRelationUnfollowByAuthorIdAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
  },
});
export const { setStatusError } = relationSlice.actions;

export default relationSlice;
