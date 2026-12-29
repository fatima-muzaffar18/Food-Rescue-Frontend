import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    getProfile,
    updateProfile
} from "../features/auth/authslice";

function Profile() {

    const dispatch = useDispatch();

    const { user, loading } = useSelector(
        (state) => state.auth
    );

    const [form, setForm] = useState({
        name: "",
        phone: "",
        address: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Backend se profile load karna
    useEffect(() => {
        dispatch(getProfile());
    }, [dispatch]);

    // User data form mein show karna
    useEffect(() => {

        if (user) {
            setForm({
                name: user.name || "",
                phone: user.phone || "",
                address: user.address || ""
            });
        }

    }, [user]);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");

        const result = await dispatch(updateProfile(form));

        if (updateProfile.fulfilled.match(result)) {

            setMessage("Profile updated successfully!");

        } else {

            setError(result.payload);

        }
    };

    if (!user) {
        return <div className="profile-loading">Loading profile...</div>;
    }

    return (

        <section className="profile-section">

            <div className="profile-card">

                <div className="profile-avatar">
                    {user.name?.charAt(0).toUpperCase()}
                </div>

                <h1>My Profile</h1>

                <p className="profile-email">{user.email}</p>

                <span className="role-badge">
                    {user.role}
                </span>

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email</label>

                    <input
                        type="email"
                        value={user.email || ""}
                        disabled
                    />

                    <label>Phone Number</label>

                    <input
                        type="text"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                    />

                    <label>Address</label>

                    <input
                        type="text"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        required
                    />

                    {error && <p className="error">{error}</p>}

                    {message && <p className="success">{message}</p>}

                    <button
                        type="submit"
                        className="form-btn"
                        disabled={loading}
                    >
                        {loading ? "Updating..." : "Update Profile"}
                    </button>

                </form>

            </div>

        </section>

    );
}

export default Profile;