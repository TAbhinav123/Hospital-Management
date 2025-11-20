import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [currentDoctor, setCurrentDoctor] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    specialization: '',
    qualification: '',
    experience: '',
    consultation_fee: '',
    department: '',
    license_number: '',
    address: ''
  });

  const navigate = useNavigate();

  // Move indianHinduNames to top level
  const indianHinduNames = [
    { first_name: 'Rajesh', last_name: 'Sharma' },
    { first_name: 'Priya', last_name: 'Patel' },
    { first_name: 'Amit', last_name: 'Kumar' },
    { first_name: 'Sunita', last_name: 'Singh' },
    { first_name: 'Vikram', last_name: 'Reddy' },
    { first_name: 'Anjali', last_name: 'Iyer' },
    { first_name: 'Sanjay', last_name: 'Mehta' },
    { first_name: 'Deepa', last_name: 'Joshi' },
    { first_name: 'Rahul', last_name: 'Verma' },
    { first_name: 'Lakshmi', last_name: 'Nair' }
  ];

  const departments = [
    'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 
    'Dermatology', 'General Medicine', 'Dentistry', 'Ophthalmology',
    'Gynecology', 'Urology', 'Psychiatry', 'ENT'
  ];

  const universities = [
    'AIIMS Delhi', 'Christian Medical College, Vellore', 
    'Armed Forces Medical College, Pune', 'Maulana Azad Medical College, Delhi',
    'King George Medical University, Lucknow', 'Institute of Medical Sciences, BHU',
    'JIPMER Puducherry', 'Kasturba Medical College, Manipal'
  ];

  const degrees = ['MBBS', 'MD', 'DM', 'MS', 'DNB', 'MCh'];

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = () => {
    try {
      let savedDoctors = JSON.parse(sessionStorage.getItem('hospital_doctors') || '[]');
      
      if (savedDoctors.length === 0) {
        savedDoctors = createSampleDoctors();
        sessionStorage.setItem('hospital_doctors', JSON.stringify(savedDoctors));
      }
      
      const processedDoctors = savedDoctors.map(doctor => ({
        ...doctor,
        user: doctor.user || { first_name: 'Unknown', last_name: 'Doctor' },
        specialization: doctor.specialization || 'General Medicine',
        department: doctor.department || doctor.specialization || 'General Medicine',
        consultation_fee: doctor.consultation_fee || 500,
        experience: doctor.experience || 5,
        qualification: doctor.qualification || 'MBBS'
      }));
      
      setDoctors(processedDoctors);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching doctors:', error);
      setLoading(false);
    }
  };

  const createSampleDoctors = () => {
    const sampleDoctors = [];
    
    let nameIndex = 0;
    
    departments.forEach(department => {
      for (let i = 0; i < 3; i++) {
        const name = indianHinduNames[nameIndex % indianHinduNames.length];
        nameIndex++;
        
        const experience = 5 + Math.floor(Math.random() * 25);
        const consultation_fee = 300 + Math.floor(Math.random() * 700);

        sampleDoctors.push({
          id: sampleDoctors.length + 1,
          user: name,
          specialization: department,
          department: department,
          qualification: `${degrees[Math.floor(Math.random() * degrees.length)]} in ${department}`,
          experience: experience,
          consultation_fee: consultation_fee,
          license_number: `MED${String(sampleDoctors.length + 1).padStart(4, '0')}`,
          email: `${name.first_name.toLowerCase()}.${name.last_name.toLowerCase()}@hospital.com`,
          phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
          address: 'Mumbai, Maharashtra, India',
          university: universities[Math.floor(Math.random() * universities.length)],
          created_at: new Date().toISOString()
        });
      }
    });

    return sampleDoctors;
  };

  // ... rest of your existing code remains the same

  const handleNewDoctor = () => {
    const randomName = indianHinduNames[Math.floor(Math.random() * indianHinduNames.length)];
    setFormData({
      first_name: randomName.first_name,
      last_name: randomName.last_name,
      email: '',
      phone: '',
      specialization: '',
      qualification: 'MBBS',
      experience: '5',
      consultation_fee: '500',
      department: '',
      license_number: '',
      address: 'Mumbai, Maharashtra, India'
    });
    setShowAddForm(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.first_name || !formData.last_name || !formData.specialization) {
      alert('Please fill in all required fields!');
      return;
    }

    const newDoctor = {
      id: doctors.length > 0 ? Math.max(...doctors.map(d => d.id)) + 1 : 1,
      user: {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email || `${formData.first_name.toLowerCase()}.${formData.last_name.toLowerCase()}@hospital.com`,
        phone: formData.phone,
        address: formData.address
      },
      specialization: formData.specialization,
      qualification: formData.qualification,
      experience: parseInt(formData.experience) || 0,
      consultation_fee: parseInt(formData.consultation_fee) || 500,
      department: formData.department || formData.specialization,
      license_number: formData.license_number || `MED${String(doctors.length + 1).padStart(4, '0')}`,
      university: universities[Math.floor(Math.random() * universities.length)],
      created_at: new Date().toISOString()
    };

    const updatedDoctors = [...doctors, newDoctor];
    setDoctors(updatedDoctors);
    sessionStorage.setItem('hospital_doctors', JSON.stringify(updatedDoctors));
    window.dispatchEvent(new Event('storage'));
    
    setShowAddForm(false);
    setCurrentDoctor(newDoctor);
    setShowSummary(true);
    
    alert('✅ Doctor added successfully!');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const renderDoctorName = (doctor) => {
    if (!doctor || !doctor.user) return 'Dr. Unknown Doctor';
    const firstName = doctor.user.first_name || 'Unknown';
    const lastName = doctor.user.last_name || 'Doctor';
    return `Dr. ${firstName} ${lastName}`;
  };

  const handleView = (doctor) => {
    setCurrentDoctor(doctor);
    setShowSummary(true);
  };

  const handleEdit = (doctor) => {
    setCurrentDoctor(doctor);
    const user = doctor.user && typeof doctor.user === 'object' ? doctor.user : { first_name: '', last_name: '' };
    
    setFormData({
      first_name: user.first_name || '',
      last_name: user.last_name || '',
      email: user.email || '',
      phone: user.phone || '',
      specialization: doctor.specialization || '',
      qualification: doctor.qualification || '',
      experience: doctor.experience || '',
      consultation_fee: doctor.consultation_fee || '',
      department: doctor.department || '',
      license_number: doctor.license_number || '',
      address: user.address || ''
    });
    setShowAddForm(true);
  };

  const handleDelete = (doctorId) => {
    if (window.confirm('Are you sure you want to delete this doctor?\nThis action cannot be undone.')) {
      const updatedDoctors = doctors.filter(d => d.id !== doctorId);
      setDoctors(updatedDoctors);
      sessionStorage.setItem('hospital_doctors', JSON.stringify(updatedDoctors));
      window.dispatchEvent(new Event('storage'));
      alert('✅ Doctor deleted successfully!');
    }
  };

  const filteredDoctors = doctors.filter(doctor => {
    const doctorName = renderDoctorName(doctor).toLowerCase();
    const matchesSearch = searchTerm === '' || 
      doctorName.includes(searchTerm.toLowerCase()) ||
      (doctor.specialization && doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDepartment = filterDepartment === '' || 
      doctor.specialization === filterDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  const availableDepartments = [...new Set(doctors.map(doctor => doctor.specialization).filter(Boolean))];

  const getSpecializationBadge = (specialization) => {
    const statusConfig = {
      'Cardiology': 'status-badge-cancelled',
      'Neurology': 'status-badge-completed', 
      'Orthopedics': 'status-badge-confirmed',
      'Pediatrics': 'status-badge-scheduled',
      'Dermatology': 'payment-badge-paid',
      'General Medicine': 'payment-badge-pending'
    };
    
    const className = statusConfig[specialization] || 'status-badge-scheduled';
    return <span className={`status-badge ${className}`}>{specialization}</span>;
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '32px' }}>
            <div>Loading doctors...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>
          🩺 Doctors Management
        </h1>
        <button className="btn btn-primary" onClick={handleNewDoctor}>
          + Add Doctor
        </button>
      </div>

      <div className="search-filter-container">
        <div className="search-box">
          <div className="search-icon">🔍</div>
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search doctors by name or specialization..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="filter-select"
          value={filterDepartment}
          onChange={(e) => setFilterDepartment(e.target.value)}
        >
          <option value="">All Departments</option>
          {availableDepartments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Doctor ID</th>
                <th>Name</th>
                <th>Specialization</th>
                <th>Qualification</th>
                <th>Experience</th>
                <th>Consultation Fee</th>
                <th>University</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map(doctor => (
                <tr key={doctor.id}>
                  <td>DR{doctor.id.toString().padStart(4, '0')}</td>
                  <td style={{ fontWeight: '600' }}>{renderDoctorName(doctor)}</td>
                  <td>
                    {getSpecializationBadge(doctor.specialization)}
                  </td>
                  <td>{doctor.qualification}</td>
                  <td>{doctor.experience} years</td>
                  <td>
                    <span className="currency">₹{doctor.consultation_fee}</span>
                  </td>
                  <td>{doctor.university}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleView(doctor)}>
                        👁️ View
                      </button>
                      <button className="btn btn-success" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEdit(doctor)}>
                        ✏️ Edit
                      </button>
                      <button className="btn btn-error" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleDelete(doctor.id)}>
                        🗑️ Delete
                      </button>
                      <button 
                        className="btn btn-secondary" 
                        style={{ padding: '6px 12px', fontSize: '12px' }}
                        onClick={() => navigate('/appointments', { 
                          state: { 
                            showForm: true, 
                            preSelectedDepartment: doctor.specialization,
                            preSelectedDoctor: doctor.id 
                          } 
                        })}
                      >
                        📅 Book
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredDoctors.length === 0 && (
          <div style={{ textAlign: 'center', padding: '32px', color: '#64748b' }}>
            {doctors.length === 0 ? (
              <>
                No doctors found. <a href="#" onClick={handleNewDoctor} style={{color: '#2563eb'}}>Add your first doctor!</a>
              </>
            ) : (
              'No doctors match your search criteria.'
            )}
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#1e293b' }}>Doctor Analytics</h3>
        <div className="grid grid-cols-4 gap-16">
          <div style={{ textAlign: 'center', padding: '16px', background: '#dbeafe', borderRadius: '8px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>{doctors.length}</div>
            <div style={{ color: '#64748b' }}>Total Doctors</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: '#dcfce7', borderRadius: '8px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>{availableDepartments.length}</div>
            <div style={{ color: '#64748b' }}>Departments</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: '#fef3c7', borderRadius: '8px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>
              ₹{doctors.length > 0 ? Math.round(doctors.reduce((sum, doctor) => sum + (doctor.consultation_fee || 0), 0) / doctors.length) : 0}
            </div>
            <div style={{ color: '#64748b' }}>Avg. Fee</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: '#f3e8ff', borderRadius: '8px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6' }}>
              {doctors.length > 0 ? Math.max(...doctors.map(d => d.experience || 0)) : 0}
            </div>
            <div style={{ color: '#64748b' }}>Max Experience</div>
          </div>
        </div>
      </div>

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">➕ Add New Doctor</h2>
              <button className="modal-close" onClick={() => setShowAddForm(false)}>×</button>
            </div>
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">First Name *</label>
                    <input
                      type="text"
                      name="first_name"
                      className="form-input"
                      value={formData.first_name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name *</label>
                    <input
                      type="text"
                      name="last_name"
                      className="form-input"
                      value={formData.last_name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input
                      type="text"
                      name="phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Specialization *</label>
                    <select name="specialization" className="form-select" value={formData.specialization} onChange={handleInputChange} required>
                      <option value="">Select Specialization</option>
                      {departments.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Qualification</label>
                    <select name="qualification" className="form-select" value={formData.qualification} onChange={handleInputChange}>
                      <option value="MBBS">MBBS</option>
                      <option value="MD">MD</option>
                      <option value="MS">MS</option>
                      <option value="DNB">DNB</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Experience (years)</label>
                    <input
                      type="number"
                      name="experience"
                      className="form-input"
                      value={formData.experience}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Consultation Fee (₹)</label>
                    <input
                      type="number"
                      name="consultation_fee"
                      className="form-input"
                      value={formData.consultation_fee}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">License Number</label>
                    <input
                      type="text"
                      name="license_number"
                      className="form-input"
                      value={formData.license_number}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Address</label>
                    <textarea
                      name="address"
                      className="form-input"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows="3"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">
                  ✅ Add Doctor
                </button>
                <button type="button" className="btn btn-error" onClick={() => setShowAddForm(false)}>
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showSummary && currentDoctor && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">👤 Doctor Summary</h2>
              <button className="modal-close" onClick={() => setShowSummary(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="summary-box">
                <div className="summary-item">
                  <span className="summary-label">Doctor ID:</span>
                  <span className="summary-value">DR{currentDoctor.id.toString().padStart(4, '0')}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Full Name:</span>
                  <span className="summary-value">{renderDoctorName(currentDoctor)}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Email:</span>
                  <span className="summary-value">{currentDoctor.user.email || 'Not provided'}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Phone:</span>
                  <span className="summary-value">{currentDoctor.user.phone || 'Not provided'}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Specialization:</span>
                  <span className="summary-value">
                    {getSpecializationBadge(currentDoctor.specialization)}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Qualification:</span>
                  <span className="summary-value">{currentDoctor.qualification}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Experience:</span>
                  <span className="summary-value">{currentDoctor.experience} years</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Consultation Fee:</span>
                  <span className="summary-value">
                    <span className="currency">₹{currentDoctor.consultation_fee}</span>
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">License Number:</span>
                  <span className="summary-value">{currentDoctor.license_number}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">University:</span>
                  <span className="summary-value">{currentDoctor.university}</span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setShowSummary(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Doctors;