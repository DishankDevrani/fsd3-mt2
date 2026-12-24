import { useState } from "react";
import { createEvent } from "../services/event.service";

const initialState = {
    title: "",
    description: "",
    category: "",
    venue: "",
    eventDate: "",
    maxParticipants: ""
};

export default function EventForm({ onEventAdded }) {
    const [form, setForm] = useState(initialState);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            await createEvent({
                ...form,
                maxParticipants: Number(form.maxParticipants)
            });

            setMessage("Event created successfully");
            setForm(initialState);
            onEventAdded();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="card">
            <h2>Add New Event</h2>

            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>Event Title</label>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <label>Description</label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />

                <label>Category</label>
                <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Seminar">Seminar</option>
                    <option value="Hackathon">Hackathon</option>
                    <option value="Competition">Competition</option>
                </select>

                <label>Venue</label>
                <input
                    name="venue"
                    value={form.venue}
                    onChange={handleChange}
                    required
                />

                <label>Event Date</label>
                <input
                    type="date"
                    name="eventDate"
                    value={form.eventDate}
                    onChange={handleChange}
                    required
                />

                <label>Maximum Participants</label>
                <input
                    type="number"
                    name="maxParticipants"
                    min="1"
                    value={form.maxParticipants}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Create Event</button>
            </form>
        </div>
    );
}