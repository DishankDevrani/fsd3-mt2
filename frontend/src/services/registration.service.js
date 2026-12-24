const API = import.meta.env.VITE_API_URL;

export const getRegistrations = async () => {
    const response = await fetch(`${API}/registrations`);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch registrations");
    }

    return data;
};

export const createRegistration = async (registration) => {
    const response = await fetch(`${API}/registrations`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(registration)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Registration failed");
    }

    return data;
};