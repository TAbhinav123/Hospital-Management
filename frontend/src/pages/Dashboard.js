import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import { apiService } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    todayAppointments: 0,
    revenue: 0
  });

  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch dashboard stats from Django backend
      const statsResponse = await fetch('http://127.0.0.1:8000/api/dashboard/stats/');
      const statsData = await statsResponse.json();
      
      // Fetch recent appointments from Django backend
      const appointmentsResponse = await fetch('http://127.0.0.1:8000/api/dashboard/recent_appointments/');
      const appointmentsData = await appointmentsResponse.json();

      console.log('Dashboard Stats:', statsData);
      console.log('Recent Appointments:', appointmentsData);

      // Transform backend data to match frontend format
      setStats({
        totalPatients: statsData.total_patients || 0,
        totalDoctors: statsData.total_doctors || 0,
        totalAppointments: statsData.total_appointments || 0,
        todayAppointments: statsData.pending_appointments || 0,
        revenue: parseFloat(statsData.total_revenue) || 0
      });

      setRecentAppointments(Array.isArray(appointmentsData) ? appointmentsData.slice(0, 5) : []);
      
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      // If backend is not available, show zeros
      setStats({
        totalPatients: 0,
        totalDoctors: 0,
        totalAppointments: 0,
        todayAppointments: 0,
        revenue: 0
      });
      setRecentAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewAppointment = (appointment) => {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title">📋 Appointment Summary</h2>
          <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
        </div>
        <div class="modal-body">
          <div class="summary-box">
            <div class="summary-item">
              <span class="summary-label">Appointment ID:</span>
              <span class="summary-value">APT${appointment.id?.toString().padStart(4, '0') || '0000'}</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Patient:</span>
              <span class="summary-value">${appointment.patient_name || 'Unknown Patient'}</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Doctor:</span>
              <span class="summary-value">${appointment.doctor_name || 'Unknown Doctor'}</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Date & Time:</span>
              <span class="summary-value">${appointment.appointment_date || 'Not set'} at ${appointment.appointment_time || 'Not set'}</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Status:</span>
              <span class="summary-value">
                <span class="status-badge ${appointment.status === 'Scheduled' ? 'status-badge-scheduled' : appointment.status === 'Completed' ? 'status-badge-completed' : 'status-badge-cancelled'}">
                  ${appointment.status || 'Scheduled'}
                </span>
              </span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Department:</span>
              <span class="summary-value">${appointment.department_name || 'General'}</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Reason:</span>
              <span class="summary-value">${appointment.reason || 'Not specified'}</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove()">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'Scheduled': { class: 'status-badge-scheduled', text: 'Scheduled' },
      'Completed': { class: 'status-badge-completed', text: 'Completed' },
      'Cancelled': { class: 'status-badge-cancelled', text: 'Cancelled' },
      'No Show': { class: 'status-badge-cancelled', text: 'No Show' }
    };
    
    const config = statusConfig[status] || statusConfig['Scheduled'];
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  if (loading) {
    return (
      <div className="main-content">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
            <p style={{ color: '#64748b' }}>Loading dashboard data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}>
          Hospital Dashboard
        </h1>
        <p style={{ color: '#64748b' }}>
          Welcome to MediCare Hospital Management System
        </p>
      </div>
      
      {/* Statistics Grid */}
      <div className="stats-grid">
        <div className="stat-card" style={{ borderLeftColor: '#2563eb', cursor: 'pointer' }} onClick={() => navigate('/patients')}>
          <div className="stat-number">{stats.totalPatients}</div>
          <div className="stat-label">Total Patients</div>
          <div style={{ fontSize: '32px', marginTop: '8px' }}>👥</div>
        </div>
        
        <div className="stat-card" style={{ borderLeftColor: '#10b981', cursor: 'pointer' }} onClick={() => navigate('/doctors')}>
          <div className="stat-number">{stats.totalDoctors}</div>
          <div className="stat-label">Total Doctors</div>
          <div style={{ fontSize: '32px', marginTop: '8px' }}>🩺</div>
        </div>
        
        <div className="stat-card" style={{ borderLeftColor: '#f59e0b', cursor: 'pointer' }} onClick={() => navigate('/appointments')}>
          <div className="stat-number">{stats.totalAppointments}</div>
          <div className="stat-label">Total Appointments</div>
          <div style={{ fontSize: '32px', marginTop: '8px' }}>📅</div>
        </div>
        
        <div className="stat-card" style={{ borderLeftColor: '#ef4444', cursor: 'pointer' }} onClick={() => navigate('/appointments')}>
          <div className="stat-number">{stats.todayAppointments}</div>
          <div className="stat-label">Today's Appointments</div>
          <div style={{ fontSize: '32px', marginTop: '8px' }}>🕒</div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#8b5cf6', cursor: 'pointer' }} onClick={() => alert(`Total Revenue: ₹${stats.revenue}`)}>
          <div className="stat-number">₹{stats.revenue}</div>
          <div className="stat-label">Total Revenue</div>
          <div style={{ fontSize: '32px', marginTop: '8px' }}>💰</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-grid">
        <div className="quick-action-btn" onClick={() => navigate('/appointments')}>
          <div className="quick-action-icon">📅</div>
          <div className="quick-action-text">Book Appointment</div>
        </div>
        <div className="quick-action-btn" onClick={() => navigate('/patients')}>
          <div className="quick-action-icon">👥</div>
          <div className="quick-action-text">Add Patient</div>
        </div>
        <div className="quick-action-btn" onClick={() => navigate('/doctors')}>
          <div className="quick-action-icon">🩺</div>
          <div className="quick-action-text">Manage Doctors</div>
        </div>
        <div className="quick-action-btn" onClick={() => navigate('/medical-records')}>
          <div className="quick-action-icon">💊</div>
          <div className="quick-action-text">Medical Records</div>
        </div>
        <div className="quick-action-btn" onClick={() => navigate('/departments')}>
          <div className="quick-action-icon">🏥</div>
          <div className="quick-action-text">Departments</div>
        </div>
        <div className="quick-action-btn" onClick={() => alert('Emergency services activated!')}>
          <div className="quick-action-icon">🚨</div>
          <div className="quick-action-text">Emergency</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-24">
        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">📋 Recent Appointments</h3>
          </div>
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {recentAppointments.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAppointments.map(appointment => (
                    <tr key={appointment.id} style={{ cursor: 'pointer' }} 
                        onClick={() => handleViewAppointment(appointment)}>
                      <td>{appointment.patient_name || 'Unknown Patient'}</td>
                      <td>{appointment.doctor_name || 'Unknown Doctor'}</td>
                      <td>{appointment.appointment_time || 'Not set'}</td>
                      <td>{getStatusBadge(appointment.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div style={{ textAlign: 'center', padding: '32px', color: '#64748b' }}>
                No recent appointments. <span style={{color: '#2563eb', cursor: 'pointer'}} onClick={() => navigate('/appointments')}>Book one now!</span>
              </div>
            )}
          </div>
        </div>

        {/* System Overview */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">📊 System Overview</h3>
          </div>
          <div style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
              <span style={{ fontWeight: '600' }}>Backend Status</span>
              <span style={{ color: '#10b981', fontWeight: '600' }}>✅ Online</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
              <span style={{ fontWeight: '600' }}>Database</span>
              <span style={{ color: '#10b981', fontWeight: '600' }}>✅ Connected</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
              <span style={{ fontWeight: '600' }}>API Endpoints</span>
              <span style={{ color: '#10b981', fontWeight: '600' }}>✅ Active</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '600' }}>Last Sync</span>
              <span style={{ color: '#64748b' }}>Just now</span>
            </div>
          </div>
        </div>
      </div>

      {/* Department Quick Access */}
      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#1e293b' }}>🏥 Quick Department Access</h3>
        <div className="specialization-grid">
          {[
            { name: 'Cardiology', icon: '❤️', desc: 'Heart Care' },
            { name: 'Neurology', icon: '🧠', desc: 'Brain & Nerves' },
            { name: 'Orthopedics', icon: '🦴', desc: 'Bones & Joints' },
            { name: 'Pediatrics', icon: '👶', desc: 'Child Care' },
            { name: 'Pulmonology', icon: '🫁', desc: 'Lung Care' },
            { name: 'Gynecology', icon: '🌸', desc: 'Women Health' }
          ].map((dept, index) => (
            <div key={index} className="specialization-card" onClick={() => navigate('/departments')}>
              <div className="specialization-icon">{dept.icon}</div>
              <div className="specialization-name">{dept.name}</div>
              <div className="specialization-desc">{dept.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;