
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

// Import API function to get donation details
import { getDonationById } from "../features/donations/donationAPI";

function DonationDetails() {
    // Get donation ID from the URL
    const { id } = useParams();

    // Store donation details
    const [donation, setDonation] = useState(null);

    // Track loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch donation details when the page loads
    useEffect(() => {
        const fetchDonationDetails = async () => {
            try {
                setLoading(true);
                setError("");

                // Get donation data from backend
                const response = await getDonationById(id);

                // Store the received donation
                setDonation(response.food);

            } catch (err) {
                setError(err.message || "Unable to load donation details.");
            } finally {
                setLoading(false);
            }
        };

        fetchDonationDetails();
    }, [id]);

    // Show loading message
    if (loading) {
        return (
            <div className="details-page">
                <p>Loading donation details...</p>
            </div>
        );
    }

    // Show error message
    if (error || !donation) {
        return (
            <div className="details-page">
                <h2>Donation Not Found</h2>
                <p>{error || "This donation could not be found."}</p>

                <Link to="/my-donations" className="outline-button">
                    ← Back to Donations
                </Link>
            </div>
        );
    }

    // Create complete image URL
    const imageUrl = donation.image
        ? `http://localhost:5000${donation.image}`
        : "";

    // Format date for display
    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleString();
    };

    return (
        <div className="details-page">

            {/* Page heading */}
            <div className="page-heading-row">
                <div>
                    <span className="eyebrow">
                        DONOR WORKSPACE / DETAILS
                    </span>

                    <h1>Donation Details</h1>

                    <p>
                        Review the complete information about your donation.
                    </p>
                </div>

                <Link to="/my-donations" className="outline-button">
                    ← Back to Donations
                </Link>
            </div>


            {/* Donation information card */}
            <section className="premium-details-card">

                <div className="details-topbar">
                    <div>
                        <span className="form-step">DONATION RECORD</span>

                        <h2>Food Donation Information</h2>

                        <p>Donation ID: {donation._id}</p>
                    </div>

                    <span className="details-status">
                        {donation.status}
                    </span>
                </div>


                {/* Food image */}
                <div className="details-image-area">

                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={donation.foodName}
                        />
                    ) : (
                        <div className="details-image-icon">
                            🍱
                        </div>
                    )}

                    <h3>{donation.foodName}</h3>

                    <p>Food donation photograph</p>
                </div>


                {/* Food information */}
                <div className="details-section-heading">
                    <span className="eyebrow">
                        DONATION OVERVIEW
                    </span>

                    <h3>Food Information</h3>
                </div>


                <div className="premium-details-grid">

                    <div className="premium-detail-item">
                        <span>Food Name</span>
                        <strong>{donation.foodName}</strong>
                    </div>

                    <div className="premium-detail-item">
                        <span>Quantity</span>
                        <strong>{donation.quantity}</strong>
                    </div>

                    <div className="premium-detail-item">
                        <span>Food Category</span>
                        <strong>{donation.category}</strong>
                    </div>

                    <div className="premium-detail-item">
                        <span>Pickup Location</span>
                        <strong>{donation.location}</strong>
                    </div>

                    <div className="premium-detail-item">
                        <span>Prepared At</span>
                        <strong>{formatDate(donation.preparedAt)}</strong>
                    </div>

                    <div className="premium-detail-item">
                        <span>Expiry At</span>
                        <strong>{formatDate(donation.expiryAt)}</strong>
                    </div>

                    <div className="premium-detail-item detail-full-width">
                        <span>Description</span>
                        <strong>{donation.description}</strong>
                    </div>

                </div>


                {/* Donation actions */}
                <div className="details-actions">

                    <Link
                        to={`/edit-donation/${donation._id}`}
                        className="primary-button"
                    >
                        Edit Donation <span>→</span>
                    </Link>

                </div>

            </section>
        </div>
    );
}

export default DonationDetails;
