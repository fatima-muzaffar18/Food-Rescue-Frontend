
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Import API function to get donor donations
import { getMyDonations } from "../features/donations/donationAPI";

function DonorDashboard() {
    // Store donations received from backend
    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch donations when dashboard loads
    useEffect(() => {
        const fetchDonations = async () => {
            try {
                const response = await getMyDonations();
                setDonations(response.foods || []);
            } catch (err) {
                setError(err.message || "Unable to load donations.");
            } finally {
                setLoading(false);
            }
        };

        fetchDonations();
    }, []);

    // Calculate donation statistics
    const totalDonations = donations.length;

    const availableDonations = donations.filter(
        (food) => food.status === "Available"
    ).length;

    const reservedDonations = donations.filter(
        (food) => food.status === "Reserved"
    ).length;

    const completedDonations = donations.filter(
        (food) => food.status === "Completed"
    ).length;

    // Get the latest three donations
    const recentDonations = [...donations]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);

    return (
        <div className="dashboard-page">

            <section className="dashboard-hero">
                <div className="hero-content">
                    <span className="eyebrow light-eyebrow">
                        FOOD RESCUE / DONOR PORTAL
                    </span>

                    <h1>Small Acts. <span>Big Impact.</span></h1>

                    <p>
                        Welcome back, Donor! Your generosity can turn
                        surplus food into hope for someone in need.
                    </p>

                    <Link to="/add-donation" className="hero-button">
                        <span>＋</span> Create a Donation
                    </Link>
                </div>

                <div className="hero-art" aria-hidden="true">
                    <div className="hero-orbit orbit-one"></div>
                    <div className="hero-orbit orbit-two"></div>
                    <div className="hero-food-card food-card-one">🥗</div>
                    <div className="hero-food-card food-card-two">🍎</div>
                    <div className="hero-food-card food-card-three">🥖</div>
                    <div className="hero-leaf">✦</div>
                </div>

                <div className="hero-decoration"></div>
            </section>

            <section className="dashboard-section">
                <div className="section-intro">
                    <div>
                        <span className="eyebrow">YOUR CONTRIBUTION</span>
                        <h2>Donation Overview</h2>
                        <p>A quick look at your food-sharing activity.</p>
                    </div>
                </div>

                <div className="dashboard-stats">

                    <article className="premium-stat-card">
                        <div className="stat-card-top">
                            <div className="stat-symbol stat-symbol-green">📦</div>
                            <span className="stat-caption">ALL TIME</span>
                        </div>
                        <h3>{loading ? "..." : totalDonations}</h3>
                        <p>Total Donations</p>
                        <span className="stat-note">Your shared contributions</span>
                    </article>

                    <article className="premium-stat-card">
                        <div className="stat-card-top">
                            <div className="stat-symbol stat-symbol-mint">🥬</div>
                            <span className="stat-caption">ACTIVE</span>
                        </div>
                        <h3>{loading ? "..." : availableDonations}</h3>
                        <p>Available Donations</p>
                        <span className="stat-note">Ready for collection</span>
                    </article>

                    <article className="premium-stat-card">
                        <div className="stat-card-top">
                            <div className="stat-symbol stat-symbol-orange">🤝</div>
                            <span className="stat-caption">IN PROGRESS</span>
                        </div>
                        <h3>{loading ? "..." : reservedDonations}</h3>
                        <p>Reserved Donations</p>
                        <span className="stat-note">Awaiting collection</span>
                    </article>

                    <article className="premium-stat-card">
                        <div className="stat-card-top">
                            <div className="stat-symbol stat-symbol-purple">✓</div>
                            <span className="stat-caption">SUCCESS</span>
                        </div>
                        <h3>{loading ? "..." : completedDonations}</h3>
                        <p>Completed Donations</p>
                        <span className="stat-note">Successfully shared</span>
                    </article>

                </div>
            </section>

            <section className="recent-donations-panel">
                <div className="section-intro">
                    <div>
                        <span className="eyebrow">LATEST ACTIVITY</span>
                        <h2>Recent Donations</h2>
                        <p>Your latest food donation records will appear here.</p>
                    </div>
                </div>

                {loading ? (
                    <div className="premium-empty-state">
                        <div className="empty-illustration">⏳</div>
                        <h3>Loading your donations...</h3>
                        <p>Please wait while we load your records.</p>
                    </div>
                ) : error ? (
                    <div className="premium-empty-state">
                        <div className="empty-illustration">⚠️</div>
                        <h3>Unable to load donations.</h3>
                        <p>{error}</p>
                    </div>
                ) : recentDonations.length === 0 ? (
                    <div className="premium-empty-state">
                        <div className="empty-illustration">🍱</div>
                        <span className="empty-kicker">YOUR JOURNEY STARTS HERE</span>
                        <h3>Your first donation is waiting to happen.</h3>
                        <p>
                            Share extra food with people who need it.
                            Every contribution makes a meaningful difference.
                        </p>
                        <Link to="/add-donation" className="primary-button">
                            Add Your First Donation <span>→</span>
                        </Link>
                    </div>
                ) : (
                    <div className="recent-donations-list">
                        {recentDonations.map((food) => (
                            <article className="recent-donation-row" key={food._id}>

                                <div className="recent-donation-icon">🍱</div>

                                <div className="recent-donation-info">
                                    <h3>{food.foodName}</h3>
                                    <p>
                                        {food.category} <span>•</span> Quantity: {food.quantity}
                                    </p>
                                    <small>
                                        {food.location}
                                    </small>
                                </div>

                                <div className="recent-donation-actions">
                                    <span className={`donation-status ${(food.status || "Available").toLowerCase()}`}>
                                        {food.status || "Available"}
                                    </span>

                                    <Link
                                        to={`/donation-details/${food._id}`}
                                        className="secondary-button"
                                    >
                                        View Details →
                                    </Link>
                                </div>

                            </article>
                        ))}
                    </div>
                )}

            </section>

        </div>
    );
}

export default DonorDashboard;
