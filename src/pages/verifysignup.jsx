import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { verifySignupOTP, resendOTP } from "../features/auth/authslice";

function VerifySignup() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email || "";

    const { loading } = useSelector((state) => state.auth);

    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setMessage("");

        const result = await dispatch(
            verifySignupOTP({
                email,
                otp
            })
        );

        if (verifySignupOTP.fulfilled.match(result)) {

            setMessage("Email verified successfully!");

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } else {

            setError(result.payload);

        }
    };

    const handleResend = async () => {

        setError("");
        setMessage("");

        const result = await dispatch(
            resendOTP({
                email,
                purpose: "signup"
            })
        );

        if (resendOTP.fulfilled.match(result)) {
            setMessage(result.payload.message || "OTP sent again.");
        } else {
            setError(result.payload);
        }
    };

    return (

        <section className="auth-section">

            <div className="auth-card">

                <h1>Verify Your Email</h1>

                <p>
                    Enter the OTP sent to your email:
                    <strong> {email}</strong>
                </p>

                <form onSubmit={handleSubmit}>

                    <label>6 Digit OTP</label>

                    <input
                        type="text"
                        inputMode="numeric"
                        maxLength="6"
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={(e) =>
                            setOtp(e.target.value.replace(/\D/g, ""))
                        }
                        required
                    />

                    {error && <p className="error">{error}</p>}

                    {message && <p className="success">{message}</p>}

                    <button
                        type="submit"
                        className="form-btn"
                        disabled={loading || otp.length !== 6 || !email}
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>

                </form>

                <button
                    type="button"
                    className="resend-btn"
                    onClick={handleResend}
                    disabled={loading || !email}
                >
                    Resend OTP
                </button>

                <p className="form-bottom">
                    <Link to="/signup">Back to Signup</Link>
                </p>

            </div>

        </section>

    );
}

export default VerifySignup;