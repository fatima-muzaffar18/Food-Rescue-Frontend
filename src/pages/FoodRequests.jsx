
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setRequests,
  addRequest,
  deleteRequest,
  updateRequest,
} from "../features/foodRequests/foodRequestsSlice";
import API from "../services/api";
import "./FoodRequests.css";

const emptyForm = {
  title: "",
  category: "Meals",
  quantity: "",
  location: "",
  description: "",
};

function formatRequest(item) {
  return {
    ...item,
    id: item._id || item.id,
    quantity: Number(item.quantity),
    icon:
      item.category === "Vegetables"
        ? "🥦"
        : item.category === "Fruits"
        ? "🍎"
        : "🍱",
  };
}

function FoodRequests() {
  const dispatch = useDispatch();

  const requests = useSelector(
    (state) => state.foodRequests.requests
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [showHelpForm, setShowHelpForm] = useState(false);

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [menuId, setMenuId] = useState(null);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState(null);

  const [helpForm, setHelpForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  // Backend se food requests load karna
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);

        const response = await API.get("/food-requests");

        const formattedRequests =
          response.data.requests.map(formatRequest);

        dispatch(setRequests(formattedRequests));
        setErrorMessage("");
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message ||
            "Unable to load food requests. Please check your backend."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [dispatch]);

  // Search aur category filter
  const filteredRequests = requests.filter((item) => {
    const matchesSearch =
      item.title?.toLowerCase().includes(search.toLowerCase()) ||
      item.location?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // Create form open
  const openCreateForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImage(null);
    setShowForm(true);
    setSuccessMessage("");
    setErrorMessage("");
  };

  // Edit form open
  const openEditForm = (request) => {
    setEditingId(request.id);

    setForm({
      title: request.title,
      category: request.category,
      quantity: request.quantity,
      location: request.location,
      description: request.description,
    });

    setImage(null);
    setShowForm(true);
    setMenuId(null);
    setSuccessMessage("");
    setErrorMessage("");
  };

  // Create aur update request
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setErrorMessage("");

      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("category", form.category);
      formData.append("quantity", Number(form.quantity));
      formData.append("location", form.location);
      formData.append("description", form.description);

      if (image) {
        formData.append("image", image);
      }

      if (editingId !== null) {
        const response = await API.put(
          `/food-requests/${editingId}`,
          formData
        );

        const updatedRequest = formatRequest(
          response.data.request
        );

        dispatch(updateRequest(updatedRequest));

        setSuccessMessage(
          "Food request updated successfully!"
        );
      } else {
        const response = await API.post(
          "/food-requests",
          formData
        );

        const newRequest = formatRequest(
          response.data.request
        );

        dispatch(addRequest(newRequest));

        setSuccessMessage(
          "Food request created successfully!"
        );
      }

      setForm(emptyForm);
      setImage(null);
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete request
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food request?"
    );

    if (!confirmDelete) return;

    try {
      setErrorMessage("");

      await API.delete(`/food-requests/${id}`);

      dispatch(deleteRequest(id));
      setMenuId(null);

      setSuccessMessage(
        "Food request deleted successfully!"
      );
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to delete this request."
      );
    }
  };

  // Help form open
  const handleHelpClick = (request) => {
    setSelectedRequest(request);
    setShowHelpForm(true);
    setMenuId(null);
    setSuccessMessage("");
  };

  // Help form submit
  const handleHelpSubmit = (e) => {
    e.preventDefault();

    setSuccessMessage(
      `Thank you, ${helpForm.name}! Your offer for "${selectedRequest.title}" has been received.`
    );

    setHelpForm({
      name: "",
      phone: "",
      message: "",
    });

    setShowHelpForm(false);
    setSelectedRequest(null);
  };

  return (
    <div className="food-page">

      {/* Navbar */}
      <nav className="food-navbar">
        <h2 className="food-logo">
          Food<span>Rescue.</span>
        </h2>

        <div className="food-nav-links">
          <a href="/">Home</a>
          <a href="#requests">Food Requests</a>
          <a href="#about">About</a>
        </div>

        <button
          className="nav-request-btn"
          onClick={openCreateForm}
        >
          + Request Food
        </button>
      </nav>

      {/* Hero Section */}
      <section className="food-hero">
        <div className="hero-content">

          <p className="hero-label">
            TOGETHER WE CAN MAKE A DIFFERENCE
          </p>

          <h1>
            Share Food.
            <br />
            <span>Spread Happiness.</span>
          </h1>

          <p className="hero-description">
            Connect people who have extra food with those who need it.
            Every meal shared creates a better tomorrow.
          </p>

          <button
            className="hero-btn"
            onClick={openCreateForm}
          >
            Request Food →
          </button>

          <div className="hero-stats">
            <div>
              <h3>1,250+</h3>
              <p>Meals Shared</p>
            </div>

            <div>
              <h3>850+</h3>
              <p>People Helped</p>
            </div>

            <div>
              <h3>{requests.length}</h3>
              <p>Active Requests</p>
            </div>
          </div>

        </div>

        <div className="hero-image">
          <div className="hero-food-circle">
            🥗
          </div>

          <div className="floating-card">
            <span>💚</span>

            <div>
              <strong>Food brings us together</strong>
              <p>Small help. Big impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Food Requests Section */}
      <section className="requests-section" id="requests">

        <div className="section-heading">
          <div>
            <p className="section-label">
              HELP SOMEONE TODAY
            </p>

            <h2>Food Requests</h2>

            <p>
              Find people who need food and make a difference.
            </p>
          </div>

          <button
            className="add-request-btn"
            onClick={openCreateForm}
          >
            + Create Request
          </button>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="success-message">
            {successMessage}

            <button
              onClick={() => setSuccessMessage("")}
            >
              ×
            </button>
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="success-message">
            {errorMessage}

            <button
              onClick={() => setErrorMessage("")}
            >
              ×
            </button>
          </div>
        )}

        {/* Search and Filter */}
        <div className="request-tools">

          <input
            type="text"
            placeholder="Search by title or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Meals">Meals</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
          </select>

        </div>

        {/* Request Cards */}
        <div className="request-grid">

          {loading ? (
            <p className="no-requests">
              Loading food requests...
            </p>
          ) : filteredRequests.length > 0 ? (
            filteredRequests.map((item) => (

              <div className="request-card" key={item.id}>

                <div className="request-card-top">

                  <div className="request-icon">
                    {item.icon}
                  </div>

                  <button
                    type="button"
                    className="menu-trigger"
                    onClick={() =>
                      setMenuId(
                        menuId === item.id ? null : item.id
                      )
                    }
                  >
                    ⋮
                  </button>

                  {menuId === item.id && (
                    <div className="request-menu">

                      <button
                        onClick={() => openEditForm(item)}
                      >
                        ✏️ Edit Request
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                      >
                        🗑️ Delete Request
                      </button>

                    </div>
                  )}

                </div>

                <span className="request-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="request-info">
                  <span>📦 {item.quantity}</span>
                  <span>📍 {item.location}</span>
                </div>

                <button
                  className="help-btn"
                  onClick={() => handleHelpClick(item)}
                >
                  I Can Help →
                </button>

              </div>

            ))
          ) : (
            <p className="no-requests">
              No food requests found.
            </p>
          )}

        </div>
      </section>

      {/* Create and Edit Form */}
      {showForm && (
        <div className="form-overlay">

          <form
            className="request-form"
            onSubmit={handleSubmit}
          >

            <button
              type="button"
              className="close-form"
              onClick={() => setShowForm(false)}
            >
              ×
            </button>

            <p className="section-label">
              HELP YOUR COMMUNITY
            </p>

            <h2>
              {editingId !== null
                ? "Edit Food Request"
                : "Create Food Request"}
            </h2>

            <label>Request Title</label>

            <input
              required
              minLength={3}
              maxLength={100}
              value={form.title}
              placeholder="e.g. Food for families"
              onChange={(e) =>
                setForm({
                  ...form,
                  title: e.target.value,
                })
              }
            />

            <label>Category</label>

            <select
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value,
                })
              }
            >
              <option>Meals</option>
              <option>Vegetables</option>
              <option>Fruits</option>
            </select>

            <label>Quantity</label>

            <input
              required
              type="number"
              min="1"
              step="1"
              value={form.quantity}
              placeholder="e.g. 10"
              onChange={(e) =>
                setForm({
                  ...form,
                  quantity: e.target.value,
                })
              }
            />

            <label>Location</label>

            <input
              required
              value={form.location}
              placeholder="Enter your location"
              onChange={(e) =>
                setForm({
                  ...form,
                  location: e.target.value,
                })
              }
            />

            <label>Description</label>

            <textarea
              required
              minLength={5}
              maxLength={1000}
              value={form.description}
              placeholder="Describe what you need..."
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />

            <label>Food Image (Optional)</label>

            <input
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp"
              onChange={(e) =>
                setImage(e.target.files[0] || null)
              }
            />

            <button
              type="submit"
              className="submit-request"
              disabled={saving}
            >
              {saving
                ? "Please wait..."
                : editingId !== null
                ? "Save Changes →"
                : "Submit Request →"}
            </button>

          </form>
        </div>
      )}

      {/* Volunteer Help Form */}
      {showHelpForm && selectedRequest && (
        <div className="form-overlay">

          <form
            className="request-form"
            onSubmit={handleHelpSubmit}
          >

            <button
              type="button"
              className="close-form"
              onClick={() => {
                setShowHelpForm(false);
                setSelectedRequest(null);
              }}
            >
              ×
            </button>

            <p className="section-label">
              MAKE A DIFFERENCE
            </p>

            <h2>Offer Your Help</h2>

            <p>
              You are offering help for:
              <strong> {selectedRequest.title}</strong>
            </p>

            <label>Your Name</label>

            <input
              required
              value={helpForm.name}
              placeholder="Enter your name"
              onChange={(e) =>
                setHelpForm({
                  ...helpForm,
                  name: e.target.value,
                })
              }
            />

            <label>Phone Number</label>

            <input
              required
              type="tel"
              value={helpForm.phone}
              placeholder="Enter your phone number"
              onChange={(e) =>
                setHelpForm({
                  ...helpForm,
                  phone: e.target.value,
                })
              }
            />

            <label>Message</label>

            <textarea
              required
              value={helpForm.message}
              placeholder="How would you like to help?"
              onChange={(e) =>
                setHelpForm({
                  ...helpForm,
                  message: e.target.value,
                })
              }
            />

            <button
              type="submit"
              className="submit-request"
            >
              Submit Offer →
            </button>

          </form>
        </div>
      )}

      {/* Footer */}
      <footer className="food-footer" id="about">

        <h2>
          Food<span>Rescue.</span>
        </h2>

        <p>
          Making the world better, one meal at a time.
        </p>

        <p>
          © 2026 Food Rescue. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default FoodRequests;
