

import { configureStore } from "@reduxjs/toolkit";
import foodRequestsReducer from "../features/foodRequests/foodRequestsSlice";

export const store = configureStore({
  reducer: {
    foodRequests: foodRequestsReducer,
  },
});
