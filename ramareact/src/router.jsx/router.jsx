import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Corrected import for Router, Routes, and Route
import Home from '../page/Home';

export default function AppRouter() { // Renamed the component to avoid naming conflict with imported Router
    return (
        <Router> {/* Use the aliased BrowserRouter as Router */}
            <Routes> {/* Routes component wraps individual Route components */}
                <Route path='/' element={<Home />} />
            </Routes>
        </Router>
    );
}