import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import MapView from '../components/MapView';

export default function HomePage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ city: '', maxPrice: '', guests: '', category: 'All' });

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.city) params.city = filters.city;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.guests) params.guests = filters.guests;
      if (filters.category !== 'All') params.category = filters.category;
      const { data } = await api.get('/listings', { params });
      setListings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchListings(); }, []);

  return (
    <div className="container">
      <form className="search-bar" onSubmit={(e) => { e.preventDefault(); fetchListings(); }}>
        <input placeholder="Where to? (City)" value={filters.city} onChange={(e) => setFilters({ ...filters, city: e.target.value })} />
        <input type="number" placeholder="Max Price ($)" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
        <input type="number" placeholder="Guests" value={filters.guests} onChange={(e) => setFilters({ ...filters, guests: e.target.value })} />
        <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
          <option value="All">All Categories</option>
          <option value="Beachfront">Beachfront</option>
          <option value="Cabins">Cabins</option>
          <option value="City">City</option>
        </select>
        <button type="submit" className="btn-primary">Search</button>
      </form>

      {loading ? (
        <p>Loading stays...</p>
      ) : listings.length === 0 ? (
        <div className="panel">No stays match your search filters.</div>
      ) : (
        <div className="split-layout">
          <div className="grid">
            {listings.map((item) => (
              <Link to={`/listings/${item._id}`} key={item._id} className="card">
                <img
                  src={item.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'}
                  alt={item.title}
                  loading="lazy"
                />
                <div className="card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="card-title">{item.location.city}, {item.location.country}</span>
                    <span>★ {item.averageRating || 'New'}</span>
                  </div>
                  <div className="muted">{item.title}</div>
                  <div className="price">${item.pricePerNight} <span className="muted">/ night</span></div>
                </div>
              </Link>
            ))}
          </div>
          <MapView listings={listings} />
        </div>
      )}
    </div>
  );
}
