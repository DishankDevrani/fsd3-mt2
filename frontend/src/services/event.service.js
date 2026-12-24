const API = import.meta.env.VITE_API_URL;

export const getEvents = async () => {
    const response = await fetch(`${API}/events`);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch events");
    }

    return data;
};

export const createEvent = async (event) => {
    const response = await fetch(`${API}/events`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(event)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to create event");
    }

    return data;
};

export const deleteEvent = async (id) => {
    const response = await fetch(`${API}/events/${id}`, {
        method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to delete event");
    }

    return data;
};