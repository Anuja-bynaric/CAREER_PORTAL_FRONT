import { createSlice } from '@reduxjs/toolkit';

const applicationSlice = createSlice({
    name: 'application',
    initialState: {
        appToken: null,
        isVerified: false,
    },
    reducers: {
        setApplicationSession: (state, action) => {
            state.appToken = action.payload;
            state.isVerified = true;
        },
        clearApplicationSession: (state) => {
            state.appToken = null;
            state.isVerified = false;
        },
    },
});

export const { setApplicationSession, clearApplicationSession } = applicationSlice.actions;
export default applicationSlice.reducer;