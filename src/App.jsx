
import {
    BrowserRouter,
    Routes,
    Route,
    NavLink
} from "react-router-dom";

import "./App.css";
import "./styles/layout.css";
import "./styles/pages.css";

import Navbar from "./components/navbar";
import Footer from "./components/footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/home";
import Signup from "./pages/signup";
import VerifySignup from "./pages/verifysignup";
import Login from "./pages/login";
import ForgotPassword from "./pages/forgotpassword";
import VerifyResetOTP from "./pages/VerifyResetOTP";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/profile";

import DonorDashboard from "./pages/DonorDashboard";
import AddDonation from "./pages/AddDonation";
import MyDonations from "./pages/MyDonations";
import EditDonation from "./pages/EditDonation";
import DonationDetails from "./pages/DonationDetails";
import DonationHistory from "./pages/DonationHistory";

import FoodRequests from "./pages/FoodRequests";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <div className="app-container">
                <aside className="sidebar">

                    <div className="logo">
                        <span>🥗</span>
                        <h2>Food Rescue</h2>
                    </div>

                    <p className="menu-heading">MAIN MENU</p>

                    <nav className="sidebar-nav">
                        <NavLink to="/" end>
                            Dashboard
                        </NavLink>

                        <NavLink to="/add-donation">
                            Add Donation
                        </NavLink>

                        <NavLink to="/my-donations">
                            My Donations
                        </NavLink>

                        <NavLink to="/donation-history">
                            Donation History
                        </NavLink>

                        <NavLink to="/food-requests">
                            Food Requests
                        </NavLink>
                    </nav>

                    <div className="sidebar-bottom">
                        <p>Donor Panel</p>
                        <small>Food Rescue Project</small>
                    </div>

                </aside>

                <main className="main-content">
                    <header className="top-header">
                        <div>
                            <h3>Food Rescue Dashboard</h3>
                            <p>Manage your food donations and requests</p>
                        </div>

                        <div className="profile">
                            <span>👤</span>
                            <div>
                                <strong>Donor</strong>
                                <small>Food Contributor</small>
                            </div>
                        </div>
                    </header>

                    <section className="page-content">
                        <Routes>
                            <Route path="/" element={<DonorDashboard />} />

                            <Route path="/home" element={<Home />} />
                            <Route path="/signup" element={<Signup />} />
                            <Route path="/verify-signup" element={<VerifySignup />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/forgot-password" element={<ForgotPassword />} />
                            <Route path="/verify-reset-otp" element={<VerifyResetOTP />} />
                            <Route path="/reset-password" element={<ResetPassword />} />

                            <Route
                                path="/profile"
                                element={
                                    <ProtectedRoute>
                                        <Profile />
                                    </ProtectedRoute>
                                }
                            />

                            <Route path="/add-donation" element={<AddDonation />} />
                            <Route path="/my-donations" element={<MyDonations />} />
                            <Route path="/edit-donation/:id" element={<EditDonation />} />
                            <Route path="/donation-details/:id" element={<DonationDetails />} />
                            <Route path="/donation-history" element={<DonationHistory />} />

                            <Route path="/food-requests" element={<FoodRequests />} />
                        </Routes>
                    </section>
                </main>
            </div>

            <Footer />
        </BrowserRouter>
    );
}

export default App;
