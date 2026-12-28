
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Import API function to get donor donations
import { getMyDonations } from "../features/donations/donationAPI";

function DonationHistory() {
    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load donation history from backend
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getMyDonations();
                setDonations(response.foods || []);
            } catch (err) {
                setError(err.message || "Failed to load donation history.");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    // Calculate donation summary
    const completedDonations = donations.filter(
        (food) => food.status === "Completed"
    );

    const reservedDonations = donations.filter(
        (food) => food.status === "Reserved"
    );

    const totalQuantity = donations.reduce(
        (total, food) => total + Number(food.quantity || 0),
        0
    );

    // Format donation date
    const formatDate = (date) => {
        if (!date) return "Date not available";

        return new Date(date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="history-page">

            <div className="page-heading-row">
                <div>
                    <span className="eyebrow">YOUR DONATION JOURNEY</span>
                    <h1>Donation History</h1>
                    <p>Look back at the food you have shared with your community.</p>
                </div>

                <span className="records-count">
                    {donations.length} Total Records
                </span>
            </div>

            <section className="history-highlight">
                <div>
                    <span className="eyebrow light-eyebrow">YOUR IMPACT SO FAR</span>
                    <h2>Every contribution tells a story.</h2>
                    <p>
                        Your donation history helps you keep track
                        of the difference you make in your community.
                    </p>
                </div>

                <div className="history-highlight-icon">🌿</div>
            </section>

            <div className="history-summary-grid">

                <article className="history-summary-card">
                    <div className="history-summary-icon history-completed">✓</div>
                    <span>COMPLETED DONATIONS</span>
                    <h2>{loading ? "..." : completedDonations.length}</h2>
                    <small>Successfully shared</small>
                </article>

                <article className="history-summary-card">
                    <div className="history-summary-icon history-reserved">🤝</div>
                    <span>RESERVED DONATIONS</span>
                    <h2>{loading ? "..." : reservedDonations.length}</h2>
                    <small>Waiting for collection</small>
                </article>

                <article className="history-summary-card">
                    <div className="history-summary-icon history-quantity">🍱</div>
                    <span>TOTAL FOOD SHARED</span>
                    <h2>{loading ? "..." : totalQuantity}</h2>
                    <small>Total quantity donated</small>
                </article>

            </div>

            <section className="history-records-panel">

                <div className="panel-heading">
                    <div>
                        <span className="eyebrow">YOUR PAST CONTRIBUTIONS</span>
                        <h2>Donation Records</h2>
                        <p>A complete record of all your food donations.</p>
                    </div>

                    <span className="records-count">
                        {loading ? "Loading..." : `${donations.length} Records`}
                    </span>
                </div>

                {loading && (
                    <div className="premium-empty-state compact-empty-state">
                        <div className="empty-illustration">⏳</div>
                        <h3>Loading donation history...</h3>
                        <p>Please wait while we load your records.</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="premium-empty-state compact-empty-state">
                        <div className="empty-illustration">⚠️</div>
                        <h3>Unable to load history.</h3>
                        <p>{error}</p>
                    </div>
                )}

                {!loading && !error && donations.length === 0 && (
                    <div className="premium-empty-state compact-empty-state">
                        <div className="empty-illustration">📋</div>
                        <span className="empty-kicker">
                            YOUR STORY WILL APPEAR HERE
                        </span>
                        <h3>No donation history yet.</h3>
                        <p>
                            Once you start sharing food, all your donation
                            records will be displayed here.
                        </p>
                    </div>
                )}

                {!loading && !error && donations.length > 0 && (
                    <div className="history-records-list">

                        {donations.map((food) => (
                            <article className="history-record-card" key={food._id}>

                                <div className="history-record-image">
                                    {food.image ? (
                                        <img
                                            src={`http://localhost:5000${food.image}`}
                                            alt={food.foodName}
                                        />
                                    ) : (
                                        <span>🍱</span>
                                    )}
                                </div>

                                <div className="history-record-info">
                                    <div className="history-record-title">
                                        <h3>{food.foodName}</h3>

                                        <span className={`donation-status ${(food.status || "Available").toLowerCase()}`}>
                                            {food.status || "Available"}
                                        </span>
                                    </div>

                                    <div className="history-record-meta">
                                        <span>📦 Quantity: {food.quantity}</span>
                                        <span>🥗 {food.category}</span>
                                        <span>📍 {food.location}</span>
                                        <span>📅 {formatDate(food.createdAt)}</span>
                                    </div>
                                </div>

                                <Link
                                    to={`/donation-details/${food._id}`}
                                    className="secondary-button history-view-button"
                                >
                                    View Details →
                                </Link>

                            </article>
                        ))}

                    </div>
                )}

            </section>

        </div>
    );
}

export default DonationHistory;
