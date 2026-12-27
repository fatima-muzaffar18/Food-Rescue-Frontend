import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from "../features/auth/authslice";

function Signup() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading } = useSelector((state) => state.auth);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        role: "Receiver"
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError("");

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        const result = await dispatch(signupUser(form));

        if (signupUser.fulfilled.match(result)) {

            navigate("/verify-signup", {
                state: {
                    email: form.email
                }
            });

        } else {

            setError(result.payload);

        }
    };

    return (

        <section className="auth-section">

            <div className="auth-card">

                <h1>Create Account</h1>

                <p>Join the Food Rescue community.</p>

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Minimum 8 characters"
                        value={form.password}
                        onChange={handleChange}
                        minLength="8"
                        required
                    />

                    <label>Phone Number</label>

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                    />

                    <label>Address</label>

                    <input
                        type="text"
                        name="address"
                        placeholder="Enter your address"
                        value={form.address}
                        onChange={handleChange}
                        required
                    />

                    <label>Register As</label>

                    <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                    >
                        <option value="Receiver">Receiver</option>
                        <option value="Donor">Donor</option>
                    </select>

                    {error && <p className="error">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="form-btn"
                    >
                        {loading ? "Please wait..." : "Create Account"}
                    </button>

                </form>

                <p className="form-bottom">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </div>

        </section>

    );
}

export default Signup;