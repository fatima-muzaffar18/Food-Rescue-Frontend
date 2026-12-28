
import { useEffect, useState } from "react";
import { addFoodDonation } from "../features/donations/donationAPI";

function AddDonation() {
    const [imagePreview, setImagePreview] = useState("");
    const [imageError, setImageError] = useState("");
    const [formMessage, setFormMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Clean up the previous image preview URL
    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    // Validate selected image and show preview
    const handleImageChange = (event) => {
        const file = event.target.files[0];

        setImageError("");
        setFormMessage("");
        setMessageType("");

        if (!file) {
            setImagePreview("");
            return;
        }

        if (!file.type.startsWith("image/")) {
            setImageError("Please select a valid image file.");
            event.target.value = "";
            setImagePreview("");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setImageError("Image size must be less than 5 MB.");
            event.target.value = "";
            setImagePreview("");
            return;
        }

        setImagePreview(URL.createObjectURL(file));
    };

    // Submit donation form
    const handleSubmit = async (event) => {
        event.preventDefault();

        setFormMessage("");
        setMessageType("");
        setImageError("");

        const form = event.currentTarget;
        const formData = new FormData(form);

        setIsSubmitting(true);

        try {
            // Send donation data to backend
            const response = await addFoodDonation(formData);

            // Display the response for testing
            console.log("API RESPONSE:", response);

            // Show success message on screen
            setMessageType("success");
            setFormMessage(
                response.message || "Food donation added successfully!"
            );

            // Show browser confirmation
            alert(response.message || "Food donation added successfully!");

            // Reset form after successful submission
            form.reset();
            setImagePreview("");

        } catch (error) {
            console.error("DONATION ERROR:", error);

            // Display error message
            setMessageType("error");
            setFormMessage(
                error.message || "Failed to submit donation. Please try again."
            );

            alert(error.message || "Failed to submit donation.");

        } finally {
            setIsSubmitting(false);
        }
    };

    // Clear form and messages
    const handleReset = () => {
        setImagePreview("");
        setImageError("");
        setFormMessage("");
        setMessageType("");
    };

    return (
        <div className="premium-donation-page">

            <div className="donation-page-heading">
                <div>
                    <span className="eyebrow">FOOD RESCUE / DONOR PORTAL</span>
                    <h1>Share Food, <span>Spread Hope.</span></h1>
                    <p>
                        Turn your extra food into someone's reason to smile.
                        Add your donation details below.
                    </p>
                </div>
                <div className="heading-decoration">🌱</div>
            </div>

            <div className="donation-layout">

                <section className="premium-form-card">

                    <div className="premium-form-header">
                        <div className="form-icon-box">🥗</div>
                        <div>
                            <span className="form-step">DONATION INFORMATION</span>
                            <h2>Donation Details</h2>
                            <p>Tell us about the food you would like to share.</p>
                        </div>
                    </div>

                    <form
                        className="premium-donation-form"
                        onSubmit={handleSubmit}
                        onReset={handleReset}
                    >

                        <div className="form-section-label">
                            <span>01</span>
                            Food Information
                        </div>

                        <div className="premium-field-grid">

                            <div className="premium-field">
                                <label htmlFor="foodName">Food Name <span>*</span></label>
                                <input
                                    id="foodName"
                                    name="foodName"
                                    type="text"
                                    placeholder="e.g. Fresh Vegetable Rice"
                                    required
                                />
                            </div>

                            <div className="premium-field">
                                <label htmlFor="quantity">Quantity <span>*</span></label>
                                <input
                                    id="quantity"
                                    name="quantity"
                                    type="number"
                                    min="1"
                                    placeholder="e.g. 10"
                                    required
                                />
                                <small>Enter the number of boxes or portions.</small>
                            </div>

                            <div className="premium-field">
                                <label htmlFor="category">Food Category <span>*</span></label>
                                <select id="category" name="category" defaultValue="" required>
                                    <option value="" disabled>Select food category</option>
                                    <option value="Cooked Food">Cooked Food</option>
                                    <option value="Fruits">Fruits</option>
                                    <option value="Vegetables">Vegetables</option>
                                    <option value="Bakery">Bakery</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="premium-field">
                                <label htmlFor="location">Pickup Location <span>*</span></label>
                                <input
                                    id="location"
                                    name="location"
                                    type="text"
                                    placeholder="Enter complete pickup location"
                                    required
                                />
                            </div>

                            <div className="premium-field premium-field-full">
                                <label htmlFor="description">Food Description <span>*</span></label>
                                <textarea
                                    id="description"
                                    name="description"
                                    rows="4"
                                    placeholder="Describe the food, its condition and any important details..."
                                    required
                                ></textarea>
                            </div>

                        </div>

                        <div className="form-section-label date-section-label">
                            <span>02</span>
                            Freshness &amp; Timing
                        </div>

                        <div className="premium-field-grid">

                            <div className="premium-field">
                                <label htmlFor="preparedAt">Prepared Date &amp; Time <span>*</span></label>
                                <input
                                    id="preparedAt"
                                    name="preparedAt"
                                    type="datetime-local"
                                    required
                                />
                            </div>

                            <div className="premium-field">
                                <label htmlFor="expiryAt">Expiry Date &amp; Time <span>*</span></label>
                                <input
                                    id="expiryAt"
                                    name="expiryAt"
                                    type="datetime-local"
                                    required
                                />
                            </div>

                        </div>

                        <div className="form-section-label upload-section-label">
                            <span>03</span>
                            Food Photograph
                        </div>

                        <div className="premium-field">
                            <label htmlFor="donation-image">Upload Food Image <span>*</span></label>

                            <div className="premium-dropzone">

                                {imagePreview ? (
                                    <div className="image-preview-wrap">
                                        <img
                                            src={imagePreview}
                                            alt="Selected food donation"
                                            className="food-image-preview"
                                        />
                                        <span className="image-preview-label">
                                            Image selected
                                        </span>
                                    </div>
                                ) : (
                                    <>
                                        <div className="dropzone-icon">📷</div>
                                        <h3>Give your donation a face.</h3>
                                        <p>
                                            Upload a clear photo so people can
                                            see the food you are sharing.
                                        </p>
                                    </>
                                )}

                                <label
                                    htmlFor="donation-image"
                                    className="premium-upload-button"
                                >
                                    {imagePreview ? "Change Image" : "Browse Images"}
                                </label>

                                <input
                                    id="donation-image"
                                    name="image"
                                    type="file"
                                    accept="image/png, image/jpeg, image/jpg"
                                    onChange={handleImageChange}
                                    required
                                    hidden
                                />

                                <small>PNG, JPG or JPEG · Maximum size 5 MB</small>
                            </div>

                            {imageError && (
                                <p className="form-error">{imageError}</p>
                            )}
                        </div>

                        {/* Show success or error message */}
                        {formMessage && (
                            <div
                                role="alert"
                                style={{
                                    display: "block",
                                    width: "100%",
                                    boxSizing: "border-box",
                                    padding: "16px 20px",
                                    marginTop: "20px",
                                    marginBottom: "15px",
                                    borderRadius: "10px",
                                    background: messageType === "success" ? "#e8f7ed" : "#fdecec",
                                    color: messageType === "success" ? "#176b4a" : "#c62828",
                                    border: messageType === "success"
                                        ? "1px solid #a8d8b8"
                                        : "1px solid #f1b5b5",
                                    fontWeight: "600",
                                    fontSize: "15px"
                                }}
                            >
                                {messageType === "success" ? "✓ " : "✕ "}
                                {formMessage}
                            </div>
                        )}

                        <div className="premium-form-actions">

                            <button
                                type="reset"
                                className="secondary-button"
                                disabled={isSubmitting}
                            >
                                Clear Form
                            </button>

                            <button
                                type="submit"
                                className="primary-button"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Submitting..." : "Submit Donation"}
                                {!isSubmitting && <span> →</span>}
                            </button>

                        </div>

                    </form>
                </section>

                <aside className="donation-tips-card">

                    <div className="tips-top-art">
                        <div className="tips-art-circle">💚</div>
                        <span className="tips-sparkle sparkle-one">✦</span>
                        <span className="tips-sparkle sparkle-two">✧</span>
                    </div>

                    <span className="tips-label">A LITTLE KINDNESS GOES FAR</span>
                    <h2>Every Meal Matters.</h2>

                    <p>
                        Food is too valuable to waste. Your contribution
                        can bring comfort and nourishment to someone.
                    </p>

                    <div className="tips-divider"></div>

                    <h3>Before you submit</h3>

                    <div className="donation-tip">
                        <span>✓</span>
                        <p>Provide accurate food information.</p>
                    </div>

                    <div className="donation-tip">
                        <span>✓</span>
                        <p>Upload a clear photograph.</p>
                    </div>

                    <div className="donation-tip">
                        <span>✓</span>
                        <p>Check the expiry date carefully.</p>
                    </div>

                    <div className="donation-tip">
                        <span>✓</span>
                        <p>Add a complete pickup location.</p>
                    </div>

                    <div className="tips-impact-box">
                        <span>🌍</span>
                        <div>
                            <strong>Share more. Waste less.</strong>
                            <small>Together, we can make a difference.</small>
                        </div>
                    </div>

                </aside>

            </div>
        </div>
    );
}

export default AddDonation;
