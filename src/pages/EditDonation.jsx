
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

// Import donation API functions
import {
    getDonationById,
    updateFoodDonation
} from "../features/donations/donationAPI";

function EditDonation() {
    // Get donation ID from URL
    const { id } = useParams();

    // Store donation form information
    const [formData, setFormData] = useState({
        foodName: "",
        quantity: "",
        category: "",
        location: "",
        description: "",
        preparedAt: "",
        expiryAt: ""
    });

    // Track loading, submitting and messages
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Convert date into datetime-local format
    const formatDateForInput = (date) => {
        if (!date) return "";

        const localDate = new Date(date);
        const offset = localDate.getTimezoneOffset() * 60000;

        return new Date(localDate.getTime() - offset)
            .toISOString()
            .slice(0, 16);
    };

    // Load existing donation information
    useEffect(() => {
        const fetchDonation = async () => {
            try {
                setLoading(true);
                setError("");

                // Get donation details from backend
                const response = await getDonationById(id);
                const food = response.food;

                // Fill form with existing donation data
                setFormData({
                    foodName: food.foodName || "",
                    quantity: food.quantity || "",
                    category: food.category || "",
                    location: food.location || "",
                    description: food.description || "",
                    preparedAt: formatDateForInput(food.preparedAt),
                    expiryAt: formatDateForInput(food.expiryAt)
                });

            } catch (err) {
                setError(err.message || "Failed to load donation.");
            } finally {
                setLoading(false);
            }
        };

        fetchDonation();
    }, [id]);

    // Handle form input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // Handle donation update
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setIsSubmitting(true);
            setError("");
            setSuccess("");

            // Send updated information to backend
            await updateFoodDonation(id, {
                ...formData,
                quantity: Number(formData.quantity)
            });

            // Show success popup after successful update
            setSuccess("Donation updated successfully!");

            // Automatically hide popup after 3 seconds
            setTimeout(() => {
                setSuccess("");
            }, 3000);

        } catch (err) {
            setError(err.message || "Failed to update donation.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Show loading message
    if (loading) {
        return (
            <div className="edit-donation-page">
                <p>Loading donation information...</p>
            </div>
        );
    }

    // Show error if donation could not be loaded
    if (error && !formData.foodName) {
        return (
            <div className="edit-donation-page">
                <h2>Unable to Load Donation</h2>
                <p>{error}</p>

                <Link to="/my-donations" className="outline-button">
                    ← Back to Donations
                </Link>
            </div>
        );
    }

    return (
        <div className="edit-donation-page">

            {/* Success Popup */}
            {success && (
                <div
                    role="alert"
                    style={{
                        position: "fixed",
                        top: "24px",
                        right: "24px",
                        zIndex: 9999,
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        background: "#ffffff",
                        color: "#176b4a",
                        padding: "17px 24px",
                        borderRadius: "12px",
                        borderLeft: "5px solid #176b4a",
                        boxShadow: "0 8px 30px rgba(0,0,0,0.14)",
                        fontSize: "14px",
                        fontWeight: "600",
                        maxWidth: "calc(100% - 48px)"
                    }}
                >
                    <span
                        style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "50%",
                            background: "#e8f5ec",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "17px",
                            flexShrink: 0
                        }}
                    >
                        ✓
                    </span>

                    <span>{success}</span>
                </div>
            )}

            <div className="page-heading-row">
                <div>
                    <span className="eyebrow">DONOR WORKSPACE / EDIT</span>
                    <h1>Edit Food Donation</h1>
                    <p>Make changes to your food donation information.</p>
                </div>

                <Link to="/my-donations" className="outline-button">
                    ← Back to Donations
                </Link>
            </div>

            <section className="premium-form-card edit-form-card">

                <div className="premium-form-header">
                    <div className="form-icon-box">✏️</div>

                    <div>
                        <span className="form-step">UPDATE INFORMATION</span>
                        <h2>Donation Details</h2>
                        <p>Donation ID: {id || "Not available"}</p>
                    </div>
                </div>

                <div className="edit-notice">
                    <span>ⓘ</span>
                    Update your donation information below.
                </div>

                {/* Show error message */}
                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <form
                    className="premium-donation-form"
                    onSubmit={handleSubmit}
                >

                    <div className="form-section-label">
                        <span>01</span>
                        Food Information
                    </div>

                    <div className="premium-field-grid">

                        <div className="premium-field">
                            <label htmlFor="edit-foodName">
                                Food Name <span>*</span>
                            </label>

                            <input
                                id="edit-foodName"
                                name="foodName"
                                type="text"
                                placeholder="Enter food name"
                                value={formData.foodName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="premium-field">
                            <label htmlFor="edit-quantity">
                                Quantity <span>*</span>
                            </label>

                            <input
                                id="edit-quantity"
                                name="quantity"
                                type="number"
                                min="1"
                                placeholder="Enter quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="premium-field">
                            <label htmlFor="edit-category">
                                Food Category <span>*</span>
                            </label>

                            <select
                                id="edit-category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>
                                    Select category
                                </option>

                                <option value="Cooked Food">Cooked Food</option>
                                <option value="Fruits">Fruits</option>
                                <option value="Vegetables">Vegetables</option>
                                <option value="Bakery">Bakery</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="premium-field">
                            <label htmlFor="edit-location">
                                Pickup Location <span>*</span>
                            </label>

                            <input
                                id="edit-location"
                                name="location"
                                type="text"
                                placeholder="Enter pickup location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="premium-field premium-field-full">
                            <label htmlFor="edit-description">
                                Food Description <span>*</span>
                            </label>

                            <textarea
                                id="edit-description"
                                name="description"
                                rows="4"
                                placeholder="Update food description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <div className="premium-field">
                            <label htmlFor="edit-preparedAt">
                                Prepared Date & Time <span>*</span>
                            </label>

                            <input
                                id="edit-preparedAt"
                                name="preparedAt"
                                type="datetime-local"
                                value={formData.preparedAt}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="premium-field">
                            <label htmlFor="edit-expiryAt">
                                Expiry Date & Time <span>*</span>
                            </label>

                            <input
                                id="edit-expiryAt"
                                name="expiryAt"
                                type="datetime-local"
                                value={formData.expiryAt}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="premium-form-actions">

                        <Link
                            to="/my-donations"
                            className="secondary-button"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Updating..." : "Save Changes"}
                            {!isSubmitting && <span> →</span>}
                        </button>

                    </div>

                </form>

            </section>

        </div>
    );
}

export default EditDonation;
