import { IAward } from "@/models/award";
import { IStatus } from "@/models/types";
import { getListAwardClient } from "@/modules/award/get-list-award-client";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface AwardState {
    awards: IAward[];
    status?: IStatus;
}

const initialState: AwardState = {
    awards: [] as IAward[],
    status: "init",
};

export const fetchAllAwardAsync = createAsyncThunk<IAward[], { type: any; eventId: string }>(
    "awards/fetchAllAwardAsync",
    async ({ type, eventId }, thunkApi) => {
        try {
            const reqType = String(type);
            // If requesting PHOTO, also fetch PHOTO_ALBUM and merge by award name
            if (reqType === "PHOTO") {
                const [photoAwards, albumAwards] = await Promise.all([
                    getListAwardClient("PHOTO", String(eventId)),
                    getListAwardClient("PHOTO_ALBUM", String(eventId)),
                ]);

                const mergedMap = new Map<string, IAward>();

                // Add photo awards first
                for (const a of photoAwards || []) {
                    mergedMap.set(a.name || "", { ...a, submissions: a.submissions ? [...a.submissions] : [] });
                }

                // Merge album awards into existing by name, or add new
                for (const a of albumAwards || []) {
                    const key = a.name || "";
                    if (mergedMap.has(key)) {
                        const existing = mergedMap.get(key)!;
                        existing.submissions = [...(existing.submissions || []), ...(a.submissions || [])];
                        mergedMap.set(key, existing);
                    } else {
                        mergedMap.set(key, { ...a, submissions: a.submissions ? [...a.submissions] : [] });
                    }
                }

                return Array.from(mergedMap.values());
            }

            const data = await getListAwardClient(reqType, String(eventId));
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const awardSlice = createSlice({
    name: "awards",
    initialState,
    reducers: {
        clearAwards: state => {
            state.awards = [];
            state.status = "init";
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchAllAwardAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchAllAwardAsync.fulfilled, (state, action) => {
                state.awards = action.payload;
                state.status = "succeeded";
            })
            .addCase(fetchAllAwardAsync.rejected, (state, action) => {
                state.status = "failed";
            });
    },
});

export const { clearAwards } = awardSlice.actions;
export default awardSlice;
