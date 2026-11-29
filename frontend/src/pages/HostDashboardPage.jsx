import React, { useState, useEffect } from 'react';
import api from '../api';

export default function HostDashboardPage() {
  const [myListings, setMyListings] = useState([]);
  const [form, setForm] = useState({
    title: '', description: '', city: '', country: '', lat: 28.6139, lng: 77.2090,
    pricePerNight: 120, maxGuests: 4, category: 'City', imageUrl: ''
  });

  const loadListings = async () => {
    const { data } = await api.get('/listings/host/mine');
    setMyListings(data);
  };

  useEffect(() => { loadListings(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/listings', {
      title: form.title,
      description: form.description,
      location: { city: form.city, country: form.country, lat: Number(form.lat), lng: Number(form.lng) },
      pricePerNight: Number(form.pricePerNight),
      maxGuests: Number(form.maxGuests),
      category: form.category,
      images: form.imageUrl ? [form.imageUrl] : []
    });
    setForm({
      title: '', description: '', city: '', country: '', lat: 28.6139, lng: 77.2090,
      pricePerNight: 120, maxGuests: 4, category: 'City', imageUrl: ''
    });
    loadListings();
  };

  const handleDelete = async (id) => {
    await api.delete(`/listings/${id}`);
    loadListings();
  };

  return (
    <div className="container">
      <h2>Host Dashboard</h2>
      <div className="split-layout" style={{ marginTop: '1rem' }}>
        <form className="panel" onSubmit={handleCreate}>
          <h3>Create New Listing</h3>
          <div className="form-group">
            <label>Title</label>
            <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              <option value="City">City</option>
              <option value="Cabins">Cabins</option>
              <option value="Beachfront">Beachfront</option>
            </select>
          </div>
          <div className="form-group">
            <label>City</label>
            <input required value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input required value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Latitude / Longitude</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="number" step="any" value={form.lat} onChange={e => setForm({ ...form, lat: e.target.value })} />
              <input type="number" step="any" value={form.lng} onChange={e => setForm({ ...form, lng: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Price per Night ($)</label>
            <input type="number" required value={form.pricePerNight} onChange={e => setForm({ ...form, pricePerNight: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Max Guests</label>
            <input type="number" required value={form.maxGuests} onChange={e => setForm({ ...form, maxGuests: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} />
          </div>
          <button type="submit" className="btn-primary">Publish Listing</button>
        </form>

        <div>
          <h3>Your Properties ({myListings.length})</h3>
          {myListings.map(item => (
            <div key={item._id} className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
              <div>
                <strong>{item.title}</strong>
                <div className="muted">
                  {item.location.city} · {item.category} · ${item.pricePerNight}/night · ★ {item.averageRating}
                </div>
              </div>
              <button onClick={() => handleDelete(item._id)} style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}