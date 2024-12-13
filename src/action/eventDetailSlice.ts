import { IEventDetail } from '@/models/event';
import { IResponseState, IStatus } from '@/models/types';
import { postFollowEvent, postUnfollowEvent } from '@/modules/events/get-event-client';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface EventDetailState {
	eventDetail: IEventDetail;
	status?: IStatus;
	statusMore?: IStatus;
	error?: string | null;
	errorMore?: string | null;
}

const initialState: EventDetailState = {
	eventDetail: {
		eventId: '',
		title: '',
		slug: '',
		thumbUrl: '',
		content: '',
		author: { userId: 0, authorId: 0, slug: '', avatarUrl: '', displayName: '', userName: '' },
		tsPublished: '',
		tsUpdated: 0,
		tsStart: 0,
		tsEnd: 0,
		location: '',
		linkGoogleMap: '',
		address: '',
		followerCount: 0,
		followed: false
	},
	status: 'init',
	error: null,
	statusMore: 'init',
	errorMore: null,
};

export const postFollowEventAsync = createAsyncThunk<IResponseState<any>, { id: string }>(
	'event/postFollowEventAsync',
	async ({ id }, thunkApi) => {
		try {
			const response = await postFollowEvent(id);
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



export const postUnfollowEventAsync = createAsyncThunk<IResponseState<any>, { id: string }>(
	'event/postUnfollowEventAsync',
	async ({ id }, thunkApi) => {
		try {
			const response = await postUnfollowEvent(id);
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


const eventDetailSlice = createSlice({
	name: 'eventDetails',
	initialState,
	reducers: {
		setEventDetails: (state, action) => {
			state.eventDetail = action.payload;
			if (action.payload) {
				state.status = 'succeeded';
			} else {
				state.status = 'failed';
			}

		}
	},
	extraReducers: (builder) => {
		builder
			.addCase(postFollowEventAsync.pending, (state) => {
				state.statusMore = 'loading';
			}).addCase(postFollowEventAsync.fulfilled, (state, action) => {
				state.statusMore = 'succeeded';
				state.eventDetail.followerCount += 1;
				state.eventDetail.followed = true;
			}).addCase(postFollowEventAsync.rejected, (state, action) => {
				state.statusMore = 'failed';
				state.errorMore = action.error.message || null;
			});
		builder
			.addCase(postUnfollowEventAsync.pending, (state) => {
				state.statusMore = 'loading';
			}).addCase(postUnfollowEventAsync.fulfilled, (state, action) => {
				state.statusMore = 'succeeded';
				state.eventDetail.followerCount -= 1;
				state.eventDetail.followed = false;
			}).addCase(postUnfollowEventAsync.rejected, (state, action) => {
				state.statusMore = 'failed';
				state.errorMore = action.error.message || null;
			});
	},
});

export const { setEventDetails } = eventDetailSlice.actions;
export default eventDetailSlice;
