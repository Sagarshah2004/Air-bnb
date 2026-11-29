import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">airbnb</Link>
      <div className="nav-links">
        <Link to="/">Explore</Link>
        {user ? (
          <>
            <Link to="/trips">My Trips</Link>
            {user.role === 'host' && <Link to="/host">Host Dashboard</Link>}
            <span className="badge">{user.name} ({user.role})</span>
            <button onClick={onLogout}>Logout</button>
          </>
        ) : (
          <Link to="/auth" className="btn-primary">Sign In / Register</Link>
        )}
      </div>
    </nav>
  );
}
