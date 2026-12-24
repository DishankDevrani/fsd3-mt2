import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Registrations from "./pages/Registrations";

export default function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <Navbar />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/events" element={<Events />} />
                        <Route path="/registrations" element={<Registrations />} />
                    </Routes>
                </main>

                <footer className="footer">
                    <p>Developed by Dishank Devrani | Roll No: 2500320100473</p>
                </footer>
            </div>
        </BrowserRouter>
    );
}