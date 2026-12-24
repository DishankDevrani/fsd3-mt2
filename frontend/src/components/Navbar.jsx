import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar">
            <h2>Campus Event Registration System</h2>

            <div className="nav-links">
                <NavLink to="/" end>Dashboard</NavLink>
                <NavLink to="/events">Manage Events</NavLink>
                <NavLink to="/registrations">Registrations</NavLink>
            </div>
        </nav>
    );
}