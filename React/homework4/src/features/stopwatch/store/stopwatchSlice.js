import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  voList: [],
  loading: false,
  error: null,
};

const slice = createSlice({
  name: 'stopwatch',
  initialState,
  reducers: {
    setVoList: (state, action) => {
      state.voList = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    reset: () => initialState,
  },
});

export const { setVoList, setLoading, setError, reset } = slice.actions;
export default slice.reducer;
