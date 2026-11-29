import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function AuthPage({ onAuth }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'guest' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const { data } = await api.post(endpoint, form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      onAuth(data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '440px' }}>
      <form className="panel" onSubmit={handleSubmit}>
        <h2>{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
        {error && <p style={{ color: '#dc2626', marginTop: '0.5rem' }}>{error}</p>}
        {isRegister && (
          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>Full Name</label>
            <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          </div>
        )}
        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label>Email</label>
          <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" required value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        </div>
        {isRegister && (
          <div className="form-group">
            <label>Account Role</label>
            <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
              <option value="guest">Guest (Book stays)</option>
              <option value="host">Host (List properties)</option>
            </select>
          </div>
        )}
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          {isRegister ? 'Register' : 'Login'}
        </button>
        <p className="muted" style={{ marginTop: '1rem', cursor: 'pointer' }} onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Already have an account? Login' : 'Need an account? Register'}
        </p>
      </form>
    </div>
  );
}
