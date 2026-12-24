import { useState } from "react";
import { deleteEvent } from "../services/event.service";

export default function EventList({ events, onEventDeleted }) {
    const [error, setError] = useState("");

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this event and its registrations?")) {
            return;
        }

        setError("");

        try {
            await deleteEvent(id);
            onEventDeleted();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="card">
            <h2>Available Events</h2>

            {error && <p className="error">{error}</p>}

            {events.length === 0 ? (
                <p>No events available.</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Category</th>
                                <th>Venue</th>
                                <th>Date</th>
                                <th>Capacity</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {events.map((event) => (
                                <tr key={event._id}>
                                    <td>{event.title}</td>
                                    <td>{event.description}</td>
                                    <td>{event.category}</td>
                                    <td>{event.venue}</td>
                                    <td>
                                        {new Date(event.eventDate).toLocaleDateString("en-IN")}
                                    </td>
                                    <td>{event.maxParticipants}</td>
                                    <td>
                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDelete(event._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}