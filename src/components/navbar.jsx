import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/auth/authslice";
import { Leaf } from "lucide-react";

function Navbar() {

    const { user } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await dispatch(logoutUser());
        navigate("/");
    };

    return (
        <header className="navbar">

            <div className="nav-container">

                <Link to="/" className="logo">
                    <Leaf size={25} />
                    Food<span>Rescue</span>
                </Link>

                <div className="nav-links">

                    <NavLink to="/">Home</NavLink>

                    <a href="/#about">About</a>

                    <a href="/#how-it-works">How It Works</a>

                    {user ? (

                        <>
                            <Link to="/profile">
                                {user.name}
                            </Link>

                            {user.role === "Donor" && (
                                <Link to="/profile">Donor Dashboard</Link>
                            )}

                            {user.role === "Receiver" && (
                                <Link to="/profile">Receiver Dashboard</Link>
                            )}

                            {user.role === "Admin" && (
                                <Link to="/profile">Admin Dashboard</Link>
                            )}

                            <button
                                className="logout-btn"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>

                    ) : (

                        <>
                            <Link to="/login">Login</Link>

                            <Link to="/signup" className="signup-btn">
                                Sign Up
                            </Link>
                        </>

                    )}

                </div>

            </div>

        </header>
    );
}

export default Navbar;