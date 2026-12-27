import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function VerifyResetOTP() {

    const location = useLocation();
    const navigate = useNavigate();

    const email = location.state?.email || "";

    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const response = await api.post(
                "/api/auth/verify-reset-otp",
                {
                    email,
                    otp
                }
            );

            navigate("/reset-password", {
                state: {
                    email,
                    resetToken: response.data.resetToken
                }
            });

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "OTP verification failed."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <section className="auth-section">

            <div className="auth-card">

                <h1>Verify Reset OTP</h1>

                <p>Enter the password reset code sent to your email.</p>

                <form onSubmit={handleSubmit}>

                    <label>6 Digit OTP</label>

                    <input
                        type="text"
                        inputMode="numeric"
                        maxLength="6"
                        value={otp}
                        onChange={(e) =>
                            setOtp(e.target.value.replace(/\D/g, ""))
                        }
                        placeholder="Enter OTP"
                        required
                    />

                    {error && <p className="error">{error}</p>}

                    <button
                        className="form-btn"
                        disabled={loading || !email || otp.length !== 6}
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>

                </form>

                <p className="form-bottom">
                    <Link to="/forgot-password">Back</Link>
                </p>

            </div>

        </section>

    );
}

export default VerifyResetOTP;