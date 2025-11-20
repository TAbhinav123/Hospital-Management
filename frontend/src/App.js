import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Appointments from './pages/Appointments';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import MedicalRecords from './pages/MedicalRecords';
import Departments from './pages/Departments';
import './styles/global.css';

// this is for Configuring axios base URL
axios.defaults.baseURL = 'http://localhost:8000/api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        fontSize: '1.5rem'
      }}>
        Loading Hospital Management System...
      </div>
    );
  }

  return (
    <div className="app">
      {user && <Navbar user={user} logout={logout} />}
      <div style={{ minHeight: 'calc(100vh - 160px)' }}>
        <Routes>
          <Route 
            path="/login" 
            element={!user ? <Login onLogin={login} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/" 
            element={user ? <Dashboard /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/appointments" 
            element={user ? <Appointments /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/patients" 
            element={user ? <Patients /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/doctors" 
            element={user ? <Doctors /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/medical-records" 
            element={user ? <MedicalRecords /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/departments" 
            element={user ? <Departments /> : <Navigate to="/login" />} 
          />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;