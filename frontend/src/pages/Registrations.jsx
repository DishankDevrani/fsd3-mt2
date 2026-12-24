import { useState, useEffect } from "react";
import RegistrationForm from "../components/RegistrationForm";
import { getEvents } from "../services/event.service";
import { getRegistrations } from "../services/registration.service";

export default function Registrations() {
    const [events, setEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadData = async () => {
        setError("");

        try {
            const [eventData, registrationData] = await Promise.all([
                getEvents(),
                getRegistrations()
            ]);

            setEvents(eventData);
            setRegistrations(registrationData);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <div className="page">
            <h1>Student Registrations</h1>

            {error && <p className="error">{error}</p>}

            <RegistrationForm
                events={events}
                onRegistrationAdded={loadData}
            />

            <div className="card">
                <h2>Registered Students</h2>

                {loading ? (
                    <p>Loading registrations...</p>
                ) : registrations.length === 0 ? (
                    <p>No registrations found.</p>
                ) : (
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Student Name</th>
                                    <th>Roll Number</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Event</th>
                                    <th>Category</th>
                                    <th>Venue</th>
                                    <th>Event Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {registrations.map((registration) => (
                                    <tr key={registration._id}>
                                        <td>{registration.studentName}</td>
                                        <td>{registration.rollNumber}</td>
                                        <td>{registration.email}</td>
                                        <td>{registration.department}</td>
                                        <td>{registration.eventId?.title || "N/A"}</td>
                                        <td>{registration.eventId?.category || "N/A"}</td>
                                        <td>{registration.eventId?.venue || "N/A"}</td>
                                        <td>
                                            {registration.eventId?.eventDate
                                                ? new Date(
                                                    registration.eventId.eventDate
                                                ).toLocaleDateString("en-IN")
                                                : "N/A"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}