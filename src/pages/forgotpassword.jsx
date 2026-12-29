import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function ForgotPassword() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            await api.post("/api/auth/forgot-password", {
                email
            });

            navigate("/verify-reset-otp", {
                state: { email }
            });

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to send OTP."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <section className="auth-section">

            <div className="auth-card">

                <h1>Forgot Password?</h1>

                <p>
                    Enter your registered email to receive
                    a password reset OTP.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your registered email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    {error && <p className="error">{error}</p>}

                    <button
                        className="form-btn"
                        disabled={loading}
                    >
                        {loading ? "Sending..." : "Send OTP"}
                    </button>

                </form>

                <p className="form-bottom">
                    <Link to="/login">Back to Login</Link>
                </p>

            </div>

        </section>

    );
}

export default ForgotPassword;