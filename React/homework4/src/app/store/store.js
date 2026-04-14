import { configureStore } from '@reduxjs/toolkit';
import stopwatchReducer from '../../features/stopwatch/store/stopwatchSlice';

const store = configureStore({
  reducer: {
    stopwatch: stopwatchReducer,
  },
});

export default store;
