import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Reservation from './pages/Reservation';
import Profile from './pages/Profile';
import MesReservations from './pages/MesReservations';
import Support from './pages/Support';
import Avis from './pages/Avis';
import './App.css';

// Composant pour les routes protégées
const ProtectedRoute = ({ element }) => {
  const token = localStorage.getItem('authToken');
  return token ? element : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
            <Route path="/reservation" element={<ProtectedRoute element={<Reservation />} />} />
            <Route path="/profile" element={<ProtectedRoute element={<Profile />} />} />
            <Route path="/mes-reservations" element={<ProtectedRoute element={<MesReservations />} />} />
            <Route path="/support" element={<ProtectedRoute element={<Support />} />} />
            <Route path="/avis" element={<ProtectedRoute element={<Avis />} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
