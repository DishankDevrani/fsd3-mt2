import { useState, useEffect } from "react";
import { getEvents } from "../services/event.service";
import { getRegistrations } from "../services/registration.service";

export default function Dashboard() {
    const [totalEvents, setTotalEvents] = useState(0);
    const [totalRegistrations, setTotalRegistrations] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const [events, registrations] = await Promise.all([
                    getEvents(),
                    getRegistrations()
                ]);

                setTotalEvents(events.length);
                setTotalRegistrations(registrations.length);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    return (
        <div className="page">
            <h1>Dashboard</h1>
            <p>Welcome to the Campus Event Registration System.</p>

            {error && <p className="error">{error}</p>}

            {loading ? (
                <p>Loading dashboard...</p>
            ) : !error && (
                <div className="stats-grid">
                    <div className="stat-card">
                        <h3>Total Events</h3>
                        <h1>{totalEvents}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Total Registrations</h3>
                        <h1>{totalRegistrations}</h1>
                    </div>
                </div>
            )}
        </div>
    );
}