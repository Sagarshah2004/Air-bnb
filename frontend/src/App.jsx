import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ListingDetailPage from './pages/ListingDetailPage';
import HostDashboardPage from './pages/HostDashboardPage';
import TripsPage from './pages/TripsPage';
import AuthPage from './pages/AuthPage';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/listings/:id" element={<ListingDetailPage user={user} />} />
        <Route path="/trips" element={user ? <TripsPage /> : <Navigate to="/auth" />} />
        <Route path="/host" element={user?.role === 'host' ? <HostDashboardPage /> : <Navigate to="/" />} />
        <Route path="/auth" element={<AuthPage onAuth={setUser} />} />
      </Routes>
    </BrowserRouter>
  );
}
