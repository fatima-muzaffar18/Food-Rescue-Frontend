
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  requests: [],
};

const foodRequestsSlice = createSlice({
  name: "foodRequests",
  initialState,

  reducers: {
    setRequests: (state, action) => {
      state.requests = action.payload;
    },

    addRequest: (state, action) => {
      state.requests.unshift(action.payload);
    },

    deleteRequest: (state, action) => {
      state.requests = state.requests.filter(
        (request) => request.id !== action.payload
      );
    },

    updateRequest: (state, action) => {
      const index = state.requests.findIndex(
        (request) => request.id === action.payload.id
      );

      if (index !== -1) {
        state.requests[index] = action.payload;
      }
    },
  },
});

export const {
  setRequests,
  addRequest,
  deleteRequest,
  updateRequest,
} = foodRequestsSlice.actions;

export default foodRequestsSlice.reducer;
