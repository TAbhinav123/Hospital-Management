import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [showDoctors, setShowDoctors] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Get data from sessionStorage instead of apiService
      let departmentsData = JSON.parse(sessionStorage.getItem('hospital_departments') || '[]');
      let doctorsData = JSON.parse(sessionStorage.getItem('hospital_doctors') || '[]');

      // If no departments in storage, create sample data
      if (departmentsData.length === 0) {
        departmentsData = [
          { id: 1, name: 'Cardiology', description: 'Heart and cardiovascular care' },
          { id: 2, name: 'Neurology', description: 'Brain and nervous system care' },
          { id: 3, name: 'Orthopedics', description: 'Bones and musculoskeletal care' },
          { id: 4, name: 'Pediatrics', description: 'Medical care for children' },
          { id: 5, name: 'Pulmonology', description: 'Respiratory system and lung care' },
          { id: 6, name: 'Gynecology', description: 'Female reproductive health' },
          { id: 7, name: 'Dermatology', description: 'Skin, hair, and nail care' },
          { id: 8, name: 'General Medicine', description: 'General health and wellness' },
          { id: 9, name: 'Dentistry', description: 'Oral and dental health' },
          { id: 10, name: 'Ophthalmology', description: 'Eye and vision care' },
          { id: 11, name: 'Urology', description: 'Urinary and male reproductive system' },
          { id: 12, name: 'Psychiatry', description: 'Mental and emotional health' },
          { id: 13, name: 'ENT', description: 'Ear, nose, and throat care' }
        ];
        sessionStorage.setItem('hospital_departments', JSON.stringify(departmentsData));
      }

      console.log('Fetched departments:', departmentsData);
      console.log('Fetched doctors:', doctorsData);

      setDepartments(departmentsData);
      setDoctors(doctorsData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Failed to load departments. Make sure backend is running.');
      setLoading(false);
    }
  };

  const handleDepartmentClick = (department) => {
    setSelectedDepartment(department);
    setShowDoctors(true);
  };

  const handleBookAppointment = (department) => {
    navigate('/appointments', { 
      state: { 
        preSelectedDepartment: department.name,
        showForm: true 
      } 
    });
  };

  const getDepartmentDoctors = (departmentName) => {
    return doctors.filter(doctor => 
      doctor.specialization === departmentName || doctor.department === departmentName
    );
  };

  const getDepartmentIcon = (departmentName) => {
    const icons = {
      'Cardiology': '❤️',
      'Neurology': '🧠',
      'Orthopedics': '🦴',
      'Pediatrics': '👶',
      'Pulmonology': '🫁',
      'Gynecology': '🌸',
      'Dermatology': '🌟',
      'General Medicine': '🩺',
      'Dentistry': '🦷',
      'Ophthalmology': '👁️',
      'Urology': '💧',
      'Psychiatry': '🧠',
      'ENT': '👂'
    };
    return icons[departmentName] || '🏥';
  };

  if (loading && departments.length === 0) {
    return (
      <div className="main-content">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '32px' }}>
            <div>Loading departments...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>
          🏥 Department Management
        </h1>
        <button className="btn btn-primary" onClick={() => navigate('/doctors')}>
          👨‍⚕️ View All Doctors
        </button>
      </div>

      {!showDoctors ? (
        <div className="grid grid-cols-2 gap-24">
          {departments.map(department => {
            const departmentDoctors = getDepartmentDoctors(department.name);
            const departmentIcon = getDepartmentIcon(department.name);
            
            return (
              <div key={department.id} className="card" style={{ cursor: 'pointer' }} 
                   onClick={() => handleDepartmentClick(department)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '40px' }}>{departmentIcon}</div>
                  <div>
                    <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1e293b' }}>
                      {department.name}
                    </h3>
                    <p style={{ color: '#64748b', fontSize: '14px' }}>
                      {department.description || 'Specialized medical care department'}
                    </p>
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <strong>Available Doctors:</strong>
                    <div style={{ color: '#64748b', fontSize: '14px' }}>{departmentDoctors.length}</div>
                  </div>
                  <div>
                    <strong>Services:</strong>
                    <div style={{ color: '#64748b', fontSize: '14px' }}>Comprehensive Care</div>
                  </div>
                </div>
                
                <div style={{ marginBottom: '16px' }}>
                  <strong>Specialized Services:</strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                    {[
                      'Consultation',
                      'Diagnosis', 
                      'Treatment',
                      'Follow-up'
                    ].map((service, index) => (
                      <span key={index} style={{
                        padding: '4px 8px',
                        background: '#f1f5f9',
                        borderRadius: '4px',
                        fontSize: '12px',
                        color: '#374151'
                      }}>
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={(e) => {
                    e.stopPropagation();
                    handleDepartmentClick(department);
                  }}>
                    👨‍⚕️ View Doctors ({departmentDoctors.length})
                  </button>
                  <button className="btn btn-success" style={{ flex: 1 }} onClick={(e) => {
                    e.stopPropagation();
                    handleBookAppointment(department);
                  }}>
                    📅 Book Appointment
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="fade-in">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <button className="btn btn-secondary" onClick={() => setShowDoctors(false)}>
              ← Back to Departments
            </button>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b' }}>
              {getDepartmentIcon(selectedDepartment.name)} Doctors in {selectedDepartment.name}
            </h2>
          </div>

          <div className="card">
            {getDepartmentDoctors(selectedDepartment.name).length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px', color: '#64748b' }}>
                No doctors found in {selectedDepartment.name} department.
                <br />
                <span 
                  style={{ color: '#2563eb', cursor: 'pointer' }} 
                  onClick={() => navigate('/doctors')}
                >
                  Add doctors to this department
                </span>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {getDepartmentDoctors(selectedDepartment.name).map(doctor => (
                  <div key={doctor.id} className="card" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '20px',
                        fontWeight: 'bold'
                      }}>
                        Dr
                      </div>
                      <div>
                        <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b' }}>
                          Dr. {doctor.name}
                        </h4>
                        <p style={{ color: '#64748b' }}>{selectedDepartment.name} Specialist</p>
                      </div>
                    </div>
                    
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontWeight: '600' }}>Experience:</span>
                        <span style={{ color: '#64748b' }}>{doctor.experience || 0}+ years</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontWeight: '600' }}>Consultation Fee:</span>
                        <span className="currency">₹{doctor.consultation_fee || 0}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: '600' }}>Status:</span>
                        <span style={{ 
                          color: doctor.available ? '#10b981' : '#ef4444',
                          fontWeight: '600'
                        }}>
                          {doctor.available ? 'Available' : 'Not Available'}
                        </span>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        className="btn btn-primary" 
                        style={{ flex: 1 }} 
                        onClick={() => navigate('/appointments', { 
                          state: { 
                            preSelectedDoctor: doctor.id,
                            preSelectedDepartment: selectedDepartment.name,
                            showForm: true 
                          } 
                        })}
                      >
                        📅 Book Appointment
                      </button>
                      <button 
                        className="btn btn-success" 
                        style={{ flex: 1 }} 
                        onClick={() => navigate('/doctors')}
                      >
                        👁️ View Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* DEPARTMENT STATISTICS */}
      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#1e293b' }}>Department Statistics</h3>
        <div className="grid grid-cols-3 gap-16">
          <div style={{ textAlign: 'center', padding: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '12px', color: 'white' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{departments.length}</div>
            <div>Total Departments</div>
          </div>
          <div style={{ textAlign: 'center', padding: '24px', background: 'linear-gradient(135deg, #f093fb, #f5576c)', borderRadius: '12px', color: 'white' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{doctors.length}</div>
            <div>Total Doctors</div>
          </div>
          <div style={{ textAlign: 'center', padding: '24px', background: 'linear-gradient(135deg, #4facfe, #00f2fe)', borderRadius: '12px', color: 'white' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>24/7</div>
            <div>Emergency Services</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Departments;