import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

// Browser se pehle se saved user lena
const savedUser = localStorage.getItem("user");

const initialState = {
    user: savedUser ? JSON.parse(savedUser) : null,
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null
};

// SIGNUP
export const signupUser = createAsyncThunk(
    "auth/signup",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/api/auth/signup",
                userData
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Signup failed"
            );
        }
    }
);

// VERIFY SIGNUP OTP
export const verifySignupOTP = createAsyncThunk(
    "auth/verifySignupOTP",
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/api/auth/verify-signup-otp",
                data
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "OTP verification failed"
            );
        }
    }
);

// RESEND OTP
export const resendOTP = createAsyncThunk(
    "auth/resendOTP",
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/api/auth/resend-otp",
                data
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Could not resend OTP"
            );
        }
    }
);

// LOGIN
export const loginUser = createAsyncThunk(
    "auth/login",
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/api/auth/login",
                credentials
            );

            const { token, user } = response.data;

            // Token aur user browser mein save karna
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Login failed"
            );
        }
    }
);

// LOGOUT
export const logoutUser = createAsyncThunk(
    "auth/logout",
    async () => {
        try {
            await api.post("/api/auth/logout");
        } catch (error) {
            // Server unavailable ho tab bhi local logout karna hai
        }

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        return true;
    }
);

// GET PROFILE
export const getProfile = createAsyncThunk(
    "auth/getProfile",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/api/users/profile");

            return response.data.user || response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Profile loading failed"
            );
        }
    }
);

// UPDATE PROFILE
export const updateProfile = createAsyncThunk(
    "auth/updateProfile",
    async (profileData, { rejectWithValue }) => {
        try {
            const response = await api.put(
                "/api/users/profile",
                profileData
            );

            return response.data.user || response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Profile update failed"
            );
        }
    }
);

// REDUX SLICE
const authSlice = createSlice({
    name: "auth",

    initialState,

    reducers: {
        clearError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {

        builder

            // SIGNUP
            .addCase(signupUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(signupUser.fulfilled, (state) => {
                state.loading = false;
            })

            .addCase(signupUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // VERIFY OTP
            .addCase(verifySignupOTP.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(verifySignupOTP.fulfilled, (state) => {
                state.loading = false;
            })

            .addCase(verifySignupOTP.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // RESEND OTP
            .addCase(resendOTP.pending, (state) => {
                state.loading = true;
            })

            .addCase(resendOTP.fulfilled, (state) => {
                state.loading = false;
            })

            .addCase(resendOTP.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // LOGIN
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
            })

            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // LOGOUT
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.error = null;
            })

            // GET PROFILE
            .addCase(getProfile.fulfilled, (state, action) => {
                state.user = action.payload;

                localStorage.setItem(
                    "user",
                    JSON.stringify(action.payload)
                );
            })

            .addCase(getProfile.rejected, (state, action) => {
                state.error = action.payload;
            })

            // UPDATE PROFILE
            .addCase(updateProfile.pending, (state) => {
                state.loading = true;
            })

            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;

                localStorage.setItem(
                    "user",
                    JSON.stringify(action.payload)
                );
            })

            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearError } = authSlice.actions;

export default authSlice.reducer;