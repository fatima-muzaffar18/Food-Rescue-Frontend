
// Backend API URL
const API_URL = "http://localhost:5000/api/food";

// Function to handle API responses
const handleResponse = async (response) => {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || data.error || "Something went wrong!"
        );
    }

    return data;
};


// Function to get all food donations
export const getAllDonations = async () => {
    const response = await fetch(`${API_URL}/all`);
    return await handleResponse(response);
};


// Function to get logged-in donor's donations
export const getMyDonations = async () => {
    const response = await fetch(`${API_URL}/my-donations`);
    return await handleResponse(response);
};


// Function to get one donation by ID
export const getDonationById = async (id) => {
    const response = await fetch(`${API_URL}/details/${id}`);
    return await handleResponse(response);
};


// Function to add a new food donation
export const addFoodDonation = async (formData) => {
    const response = await fetch(`${API_URL}/add`, {
        method: "POST",
        body: formData
    });

    return await handleResponse(response);
};


// Function to update an existing food donation
export const updateFoodDonation = async (id, data) => {
    const response = await fetch(`${API_URL}/update/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    return await handleResponse(response);
};


// Function to delete an existing food donation
export const deleteFoodDonation = async (id) => {
    const response = await fetch(`${API_URL}/delete/${id}`, {
        method: "DELETE"
    });

    return await handleResponse(response);
};
