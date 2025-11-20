import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post('/users/login/', formData);
      onLogin(response.data.user);
    } catch (error) {
      setError('Invalid username or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ 
            fontSize: '2rem', 
            fontWeight: 'bold', 
            color: 'var(--text-primary)',
            marginBottom: '0.5rem'
          }}>
            🏥 MediCare
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Hospital Management System
          </p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-input"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>
          
          {error && (
            <div style={{ 
              color: 'var(--error)', 
              marginBottom: '1rem', 
              textAlign: 'center',
              padding: '0.75rem',
              background: '#fef2f2',
              borderRadius: '0.5rem',
              border: '1px solid #fecaca'
            }}>
              {error}
            </div>
          )}
          
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login to System'}
          </button>
        </form>
        
        <div style={{ 
          marginTop: '2rem', 
          textAlign: 'center', 
          color: 'var(--text-secondary)',
          fontSize: '0.875rem'
        }}>
          <strong>Demo Credentials:</strong><br/>
          Username: admin | Password: admin123
        </div>
      </div>
    </div>
  );
};

export default Login;