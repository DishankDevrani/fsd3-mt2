import { useState, useEffect } from "react";
import EventForm from "../components/EventForm";
import EventList from "../components/EventList";
import { getEvents } from "../services/event.service";

export default function Events() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadEvents = async () => {
        setError("");

        try {
            const data = await getEvents();
            setEvents(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadEvents();
    }, []);

    return (
        <div className="page">
            <h1>Manage Events</h1>

            {error && <p className="error">{error}</p>}

            <EventForm onEventAdded={loadEvents} />

            {loading ? (
                <p>Loading events...</p>
            ) : (
                <EventList
                    events={events}
                    onEventDeleted={loadEvents}
                />
            )}
        </div>
    );
}