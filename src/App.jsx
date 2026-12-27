
import { Routes, Route } from "react-router-dom";

// CSS files
import "./styles/layout.css";
import "./styles/pages.css";

// Components
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/home";
import Signup from "./pages/signup";
import VerifySignup from "./pages/verifysignup";
import Login from "./pages/login";
import ForgotPassword from "./pages/forgotpassword";
import VerifyResetOTP from "./pages/VerifyResetOTP";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/profile";

function App() {
    return (
        <>
            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main>
                <Routes>

                    {/* Home Page */}
                    <Route
                        path="/"
                        element={<Home />}
                    />

                    {/* Signup Page */}
                    <Route
                        path="/signup"
                        element={<Signup />}
                    />

                    {/* Signup OTP Verification */}
                    <Route
                        path="/verify-signup"
                        element={<VerifySignup />}
                    />

                    {/* Login Page */}
                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    {/* Forgot Password */}
                    <Route
                        path="/forgot-password"
                        element={<ForgotPassword />}
                    />

                    {/* Reset Password OTP Verification */}
                    <Route
                        path="/verify-reset-otp"
                        element={<VerifyResetOTP />}
                    />

                    {/* New Password Page */}
                    <Route
                        path="/reset-password"
                        element={<ResetPassword />}
                    />

                    {/* Protected Profile Page */}
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />

                </Routes>
            </main>

            {/* Footer */}
            <Footer />
        </>
    );
}

export default App;
