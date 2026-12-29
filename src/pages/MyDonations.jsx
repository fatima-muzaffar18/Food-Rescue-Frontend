
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// // Import API function to get donor donations
// import { getMyDonations } from "../features/donations/donationAPI";

// function MyDonations() {
//     // Store donations received from backend
//     const [donations, setDonations] = useState([]);

//     // Track loading and error messages
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     // Fetch donations when page loads
//     useEffect(() => {
//         fetchMyDonations();
//     }, []);

//     // Get donations from backend
//     const fetchMyDonations = async () => {
//         try {
//             setLoading(true);
//             setError("");

//             const response = await getMyDonations();

//             setDonations(response.foods || []);
//         } catch (err) {
//             setError(err.message || "Unable to load donations.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     // Calculate donation statistics
//     const totalDonations = donations.length;

//     const availableDonations = donations.filter(
//         (food) => food.status === "Available"
//     ).length;

//     const reservedDonations = donations.filter(
//         (food) => food.status === "Reserved"
//     ).length;

//     const completedDonations = donations.filter(
//         (food) => food.status === "Completed"
//     ).length;

//     // Format date and time
//     const formatDate = (date) => {
//         if (!date) return "Not available";

//         return new Date(date).toLocaleString("en-GB", {
//             day: "2-digit",
//             month: "short",
//             year: "numeric",
//             hour: "2-digit",
//             minute: "2-digit"
//         });
//     };

//     // Create backend image URL
//     const getImageUrl = (image) => {
//         if (!image) return "";

//         return `http://localhost:5000${image}`;
//     };

//     return (
//         <div className="donations-page">

//             {/* Page heading */}
//             <div className="page-heading-row">
//                 <div>
//                     <span className="eyebrow">DONOR WORKSPACE</span>
//                     <h1>My Donations</h1>
//                     <p>
//                         Keep track of the food you have shared with your community.
//                     </p>
//                 </div>

//                 <Link to="/add-donation" className="primary-button">
//                     ＋ Add Donation
//                 </Link>
//             </div>

//             {/* Donation statistics */}
//             <div className="donation-summary-grid">

//                 <article className="summary-card">
//                     <span className="summary-icon summary-green">📦</span>
//                     <div>
//                         <small>TOTAL DONATIONS</small>
//                         <h2>{totalDonations}</h2>
//                     </div>
//                 </article>

//                 <article className="summary-card">
//                     <span className="summary-icon summary-mint">🥬</span>
//                     <div>
//                         <small>AVAILABLE</small>
//                         <h2>{availableDonations}</h2>
//                     </div>
//                 </article>

//                 <article className="summary-card">
//                     <span className="summary-icon summary-orange">🤝</span>
//                     <div>
//                         <small>RESERVED</small>
//                         <h2>{reservedDonations}</h2>
//                     </div>
//                 </article>

//                 <article className="summary-card">
//                     <span className="summary-icon summary-purple">✓</span>
//                     <div>
//                         <small>COMPLETED</small>
//                         <h2>{completedDonations}</h2>
//                     </div>
//                 </article>

//             </div>

//             {/* Donation records panel */}
//             <section className="donations-table-panel">

//                 <div className="panel-heading">
//                     <div>
//                         <span className="eyebrow">YOUR FOOD CONTRIBUTIONS</span>
//                         <h2>All Food Donations</h2>
//                         <p>Manage and review your donation records.</p>
//                     </div>

//                     <span className="records-count">
//                         {totalDonations} Records
//                     </span>
//                 </div>

//                 {/* Loading state */}
//                 {loading && (
//                     <div className="donation-message">
//                         <span>🌱</span>
//                         <h3>Loading your donations...</h3>
//                         <p>Please wait while we fetch your records.</p>
//                     </div>
//                 )}

//                 {/* Error state */}
//                 {!loading && error && (
//                     <div className="donation-message">
//                         <span>⚠️</span>
//                         <h3>Unable to load donations</h3>
//                         <p>{error}</p>

//                         <button
//                             type="button"
//                             className="primary-button"
//                             onClick={fetchMyDonations}
//                         >
//                             Try Again
//                         </button>
//                     </div>
//                 )}

//                 {/* Empty state */}
//                 {!loading && !error && donations.length === 0 && (
//                     <div className="premium-empty-state">
//                         <div className="empty-illustration">🍱</div>

//                         <span className="empty-kicker">NOTHING HERE YET</span>

//                         <h3>Your donation list is waiting for you.</h3>

//                         <p>
//                             Add your first food donation and manage it here.
//                         </p>

//                         <Link to="/add-donation" className="primary-button">
//                             Create a Donation →
//                         </Link>
//                     </div>
//                 )}

//                 {/* Donation cards */}
//                 {!loading && !error && donations.length > 0 && (
//                     <div className="donations-list">

//                         {donations.map((food) => (
//                             <article
//                                 className="donation-item-card"
//                                 key={food._id}
//                             >

//                                 {/* Food image */}
//                                 <div className="donation-item-image">
//                                     {food.image ? (
//                                         <img
//                                             src={getImageUrl(food.image)}
//                                             alt={food.foodName}
//                                         />
//                                     ) : (
//                                         <span>🍱</span>
//                                     )}
//                                 </div>

//                                 {/* Food details */}
//                                 <div className="donation-item-info">

//                                     <div className="donation-item-heading">
//                                         <div>
//                                             <span className="donation-category">
//                                                 {food.category}
//                                             </span>

//                                             <h3>{food.foodName}</h3>
//                                         </div>

//                                         <span
//                                             className={`donation-status ${food.status?.toLowerCase()}`}
//                                         >
//                                             {food.status}
//                                         </span>
//                                     </div>

//                                     <p className="donation-description">
//                                         {food.description}
//                                     </p>

//                                     <div className="donation-item-details">

//                                         <div>
//                                             <span>Quantity</span>
//                                             <strong>{food.quantity} Portions</strong>
//                                         </div>

//                                         <div>
//                                             <span>Pickup Location</span>
//                                             <strong>{food.location}</strong>
//                                         </div>

//                                         <div>
//                                             <span>Prepared At</span>
//                                             <strong>{formatDate(food.preparedAt)}</strong>
//                                         </div>

//                                         <div>
//                                             <span>Expiry At</span>
//                                             <strong>{formatDate(food.expiryAt)}</strong>
//                                         </div>

//                                     </div>

//                                 </div>

//                             </article>
//                         ))}

//                     </div>
//                 )}

//             </section>

//         </div>
//     );
// }

// export default MyDonations;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Import donation API functions
import {
    getMyDonations,
    deleteFoodDonation
} from "../features/donations/donationAPI";

function MyDonations() {
    // Store donations received from backend
    const [donations, setDonations] = useState([]);

    // Track loading, error and delete messages
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Fetch donations when page loads
    useEffect(() => {
        fetchMyDonations();
    }, []);

    // Get donations from backend
    const fetchMyDonations = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getMyDonations();
            setDonations(response.foods || []);
        } catch (err) {
            setError(err.message || "Unable to load donations.");
        } finally {
            setLoading(false);
        }
    };

    // Delete selected donation
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this donation?"
        );

        if (!confirmDelete) return;

        try {
            await deleteFoodDonation(id);

            // Remove deleted donation from the screen
            setDonations((previousDonations) =>
                previousDonations.filter((food) => food._id !== id)
            );

            setMessage("Donation deleted successfully!");
        } catch (err) {
            setError(err.message || "Unable to delete donation.");
        }
    };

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

    // Format date and time
    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    // Create backend image URL
    const getImageUrl = (image) => {
        if (!image) return "";

        return `http://localhost:5000${image}`;
    };

    return (
        <div className="donations-page">

            {/* Page heading */}
            <div className="page-heading-row">
                <div>
                    <span className="eyebrow">DONOR WORKSPACE</span>
                    <h1>My Donations</h1>
                    <p>
                        Keep track of the food you have shared with your community.
                    </p>
                </div>

                <Link to="/add-donation" className="primary-button">
                    ＋ Add Donation
                </Link>
            </div>

            {/* Donation statistics */}
            <div className="donation-summary-grid">

                <article className="summary-card">
                    <span className="summary-icon summary-green">📦</span>
                    <div>
                        <small>TOTAL DONATIONS</small>
                        <h2>{totalDonations}</h2>
                    </div>
                </article>

                <article className="summary-card">
                    <span className="summary-icon summary-mint">🥬</span>
                    <div>
                        <small>AVAILABLE</small>
                        <h2>{availableDonations}</h2>
                    </div>
                </article>

                <article className="summary-card">
                    <span className="summary-icon summary-orange">🤝</span>
                    <div>
                        <small>RESERVED</small>
                        <h2>{reservedDonations}</h2>
                    </div>
                </article>

                <article className="summary-card">
                    <span className="summary-icon summary-purple">✓</span>
                    <div>
                        <small>COMPLETED</small>
                        <h2>{completedDonations}</h2>
                    </div>
                </article>

            </div>

            {/* Donation records panel */}
            <section className="donations-table-panel">

                <div className="panel-heading">
                    <div>
                        <span className="eyebrow">YOUR FOOD CONTRIBUTIONS</span>
                        <h2>All Food Donations</h2>
                        <p>Manage and review your donation records.</p>
                    </div>

                    <span className="records-count">
                        {totalDonations} Records
                    </span>
                </div>

                {/* Success message */}
                {message && (
                    <p className="success-message">{message}</p>
                )}

                {/* Loading state */}
                {loading && (
                    <div className="donation-message">
                        <span>🌱</span>
                        <h3>Loading your donations...</h3>
                        <p>Please wait while we fetch your records.</p>
                    </div>
                )}

                {/* Error state */}
                {!loading && error && (
                    <div className="donation-message">
                        <span>⚠️</span>
                        <h3>Unable to load donations</h3>
                        <p>{error}</p>

                        <button
                            type="button"
                            className="primary-button"
                            onClick={fetchMyDonations}
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Empty state */}
                {!loading && !error && donations.length === 0 && (
                    <div className="premium-empty-state">
                        <div className="empty-illustration">🍱</div>

                        <span className="empty-kicker">NOTHING HERE YET</span>

                        <h3>Your donation list is waiting for you.</h3>

                        <p>
                            Add your first food donation and manage it here.
                        </p>

                        <Link to="/add-donation" className="primary-button">
                            Create a Donation →
                        </Link>
                    </div>
                )}

                {/* Donation cards */}
                {!loading && !error && donations.length > 0 && (
                    <div className="donations-list">

                        {donations.map((food) => (
                            <article
                                className="donation-item-card"
                                key={food._id}
                            >

                                {/* Food image */}
                                <div className="donation-item-image">
                                    {food.image ? (
                                        <img
                                            src={getImageUrl(food.image)}
                                            alt={food.foodName}
                                        />
                                    ) : (
                                        <span>🍱</span>
                                    )}
                                </div>

                                {/* Food details */}
                                <div className="donation-item-info">

                                    <div className="donation-item-heading">
                                        <div>
                                            <span className="donation-category">
                                                {food.category}
                                            </span>

                                            <h3>{food.foodName}</h3>
                                        </div>

                                        <span
                                            className={`donation-status ${food.status?.toLowerCase()}`}
                                        >
                                            {food.status}
                                        </span>
                                    </div>

                                    <p className="donation-description">
                                        {food.description}
                                    </p>

                                    <div className="donation-item-details">

                                        <div>
                                            <span>Quantity</span>
                                            <strong>{food.quantity} Portions</strong>
                                        </div>

                                        <div>
                                            <span>Pickup Location</span>
                                            <strong>{food.location}</strong>
                                        </div>

                                        <div>
                                            <span>Prepared At</span>
                                            <strong>{formatDate(food.preparedAt)}</strong>
                                        </div>

                                        <div>
                                            <span>Expiry At</span>
                                            <strong>{formatDate(food.expiryAt)}</strong>
                                        </div>

                                    </div>

                                    {/* Donation action buttons */}
                                    <div className="donation-actions">

                                        <Link
                                            to={`/donation-details/${food._id}`}
                                            className="secondary-button"
                                        >
                                            View Details
                                        </Link>

                                        <Link
                                            to={`/edit-donation/${food._id}`}
                                            className="primary-button"
                                        >
                                            Edit Donation
                                        </Link>

                                        <button
                                            type="button"
                                            className="delete-button"
                                            onClick={() => handleDelete(food._id)}
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </article>
                        ))}

                    </div>
                )}

            </section>

        </div>
    );
}

export default MyDonations;
