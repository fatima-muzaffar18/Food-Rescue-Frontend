
import { createSlice } from "@reduxjs/toolkit";

// Set initial authentication state
const initialState = {
    user: null,
    isLoggedIn: false
};

// Create authentication slice
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {

        // Save logged-in user information
        login: (state, action) => {
            state.user = action.payload;
            state.isLoggedIn = true;
        },

        // Clear user information during logout
        logout: (state) => {
            state.user = null;
            state.isLoggedIn = false;
        }
    }
});

// Export authentication actions
export const { login, logout } = authSlice.actions;

// Export authentication reducer
export default authSlice.reducer;
