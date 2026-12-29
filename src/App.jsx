
import {
    BrowserRouter,
    Routes,
    Route,
    NavLink
} from "react-router-dom";

// CSS files
import "./App.css";
import "./styles/layout.css";
import "./styles/pages.css";

// Authentication components
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Authentication pages
import Home from "./pages/home";
import Signup from "./pages/signup";
import VerifySignup from "./pages/verifysignup";
import Login from "./pages/login";
import ForgotPassword from "./pages/forgotpassword";
import VerifyResetOTP from "./pages/VerifyResetOTP";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/profile";

// Donor Module pages
import DonorDashboard from "./pages/DonorDashboard";
import AddDonation from "./pages/AddDonation";
import MyDonations from "./pages/MyDonations";
import EditDonation from "./pages/EditDonation";
import DonationDetails from "./pages/DonationDetails";
import DonationHistory from "./pages/DonationHistory";

// Faiqa's Request Management components
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import ReceivedRequests from "./pages/ReceivedRequests";
import RequestDetails from "./pages/RequestDetails";
import RequestStatus from "./pages/RequestStatus";
import PickupConfirmation from "./pages/PickupConfirmation";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <div className="app-container">

                {/* Main sidebar */}
                <aside className="sidebar">
                    <div className="logo">
                        <span>🥗</span>
                        <h2>Food Rescue</h2>
                    </div>

                    <p className="menu-heading">MAIN MENU</p>

                    <nav className="sidebar-nav">
                        <NavLink to="/" end>Dashboard</NavLink>
                        <NavLink to="/add-donation">Add Donation</NavLink>
                        <NavLink to="/my-donations">My Donations</NavLink>
                        <NavLink to="/donation-history">Donation History</NavLink>
                        <NavLink to="/received-requests">Received Requests</NavLink>
                        <NavLink to="/request-status">Request Status</NavLink>
                    </nav>

                    <div className="sidebar-bottom">
                        <p>Donor Panel</p>
                        <small>Food Rescue Project</small>
                    </div>
                </aside>

                {/* Main content */}
                <main className="main-content">
                    <header className="top-header">
                        <div>
                            <h3>Food Rescue Dashboard</h3>
                            <p>Manage donations and food requests</p>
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

                            {/* Authentication routes */}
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

                            {/* Donor Module routes */}
                            <Route path="/" element={<DonorDashboard />} />
                            <Route path="/add-donation" element={<AddDonation />} />
                            <Route path="/my-donations" element={<MyDonations />} />
                            <Route path="/edit-donation/:id" element={<EditDonation />} />
                            <Route path="/donation-details/:id" element={<DonationDetails />} />
                            <Route path="/donation-history" element={<DonationHistory />} />

                            {/* Faiqa's Request Management routes */}
                            <Route path="/received-requests" element={<ReceivedRequests />} />
                            <Route path="/request-details" element={<RequestDetails />} />
                            <Route path="/request-status" element={<RequestStatus />} />
                            <Route path="/pickup-confirmation" element={<PickupConfirmation />} />

                        </Routes>
                    </section>
                </main>
            </div>

            <Footer />
        </BrowserRouter>
    );
}

export default App;
