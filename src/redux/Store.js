import { configureStore } from '@reduxjs/toolkit';
// Import the reducer from your ApplicationSlice.jsx file
import applicationReducer from './ApplicationSlice';

export const store = configureStore({
    reducer: {
        // This 'application' key is what you'll use in useSelector(state => state.application)
        application: applicationReducer,
    },
});

export default store;