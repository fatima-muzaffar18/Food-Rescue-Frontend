import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function ResetPassword() {

    const location = useLocation();
    const navigate = useNavigate();

    const { email, resetToken } = location.state || {};

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (newPassword.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {

            await api.post("/api/auth/reset-password", {
                email,
                resetToken,
                newPassword
            });

            navigate("/login");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Password reset failed."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <section className="auth-section">

            <div className="auth-card">

                <h1>Set New Password</h1>

                <p>Create a new password for your account.</p>

                {!resetToken && (
                    <p className="error">
                        Reset session missing. Please verify your OTP again.
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <label>New Password</label>

                    <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        minLength="8"
                        required
                    />

                    <label>Confirm Password</label>

                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />

                    {error && <p className="error">{error}</p>}

                    <button
                        className="form-btn"
                        disabled={loading || !resetToken}
                    >
                        {loading ? "Updating..." : "Update Password"}
                    </button>

                </form>

                <p className="form-bottom">
                    <Link to="/login">Back to Login</Link>
                </p>

            </div>

        </section>

    );
}

export default ResetPassword;