import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, logout }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-content">
        <div className="logo">
          <span>🏥</span>
          MediCare Hospital
        </div>
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            📊 Dashboard
          </Link>
          <Link 
            to="/appointments" 
            className={`nav-link ${isActive('/appointments') ? 'active' : ''}`}
          >
            📅 Appointments
          </Link>
          <Link 
            to="/patients" 
            className={`nav-link ${isActive('/patients') ? 'active' : ''}`}
          >
            👥 Patients
          </Link>
          <Link 
            to="/doctors" 
            className={`nav-link ${isActive('/doctors') ? 'active' : ''}`}
          >
            🩺 Doctors
          </Link>
          <Link 
            to="/departments" 
            className={`nav-link ${isActive('/departments') ? 'active' : ''}`}
          >
            🏥 Departments
          </Link>
          <Link 
            to="/medical-records" 
            className={`nav-link ${isActive('/medical-records') ? 'active' : ''}`}
          >
            💊 Medical Records
          </Link>
          <div 
            className="nav-link" 
            onClick={logout} 
            style={{cursor: 'pointer', background: 'rgba(255,255,255,0.1)'}}
          >
            🚪 Logout {user?.first_name} {user?.last_name}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;