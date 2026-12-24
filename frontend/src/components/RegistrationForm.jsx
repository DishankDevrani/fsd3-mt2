import { useState } from "react";
import { createRegistration } from "../services/registration.service";

const initialState = {
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    eventId: ""
};

export default function RegistrationForm({
    events,
    onRegistrationAdded
}) {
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
            await createRegistration(form);

            setMessage("Student registered successfully");
            setForm(initialState);
            onRegistrationAdded();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="card">
            <h2>Student Registration</h2>

            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>Student Name</label>
                <input
                    name="studentName"
                    value={form.studentName}
                    onChange={handleChange}
                    required
                />

                <label>Roll Number</label>
                <input
                    name="rollNumber"
                    value={form.rollNumber}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <label>Department</label>
                <input
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    required
                />

                <label>Select Event</label>
                <select
                    name="eventId"
                    value={form.eventId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select an Event</option>

                    {events.map((event) => (
                        <option key={event._id} value={event._id}>
                            {event.title}
                        </option>
                    ))}
                </select>

                <button type="submit" disabled={events.length === 0}>
                    Register Student
                </button>
            </form>
        </div>
    );
}