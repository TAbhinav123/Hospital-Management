import React, { useState, useEffect } from 'react';

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [currentPatient, setCurrentPatient] = useState(null);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone: '',
    blood_group: '',
    allergies: '',
    emergency_contact: ''
  });

  useEffect(() => {
    // Clear any old localStorage data
    localStorage.removeItem('hospital_patients');
    fetchPatients();
  }, []);

  const fetchPatients = () => {
    try {
      const savedPatients = JSON.parse(sessionStorage.getItem('hospital_patients') || '[]');
      
      if (savedPatients.length === 0) {
        const hinduNames = [
          "Aarav", "Sharma", "Vihaan", "Gupta", "Advait", "Patel", "Arjun", "Singh", 
          "Rohan", "Kumar", "Krish", "Malhotra", "Raj", "Mehta", "Sameer", "Joshi",
          "Vikram", "Reddy", "Ankit", "Choudhary", "Ravi", "Iyer", "Deepak", "Nair",
          "Sanjay", "Mishra", "Pradeep", "Tiwari", "Manoj", "Bajpai", "Suresh", "Yadav",
          "Ashok", "Rao", "Nitin", "Desai", "Vinod", "Kapoor", "Karan", "Seth",
          "Rahul", "Verma", "Ajay", "Chatterjee", "Mohan", "Biswas", "Sunil", "Agarwal",
          "Amit", "Trivedi", "Priya", "Sharma", "Anjali", "Patel", "Neha", "Gupta",
          "Sunita", "Singh", "Radha", "Kumar", "Kavita", "Joshi", "Pooja", "Reddy",
          "Meera", "Iyer", "Sita", "Nair", "Rina", "Mishra", "Deepika", "Tiwari",
          "Ananya", "Yadav", "Shweta", "Rao", "Nisha", "Desai", "Lakshmi", "Kapoor",
          "Divya", "Seth", "Ritu", "Verma", "Maya", "Chatterjee", "Gita", "Biswas",
          "Asha", "Agarwal", "Madhu", "Trivedi", "Tara", "Malhotra", "Preeti", "Choudhary",
          "Sneha", "Bajpai", "Anuradha", "Mehta"
        ];

        const samplePatients = Array.from({ length: 50 }, (_, i) => {
          const firstName = hinduNames[i * 2];
          const lastName = hinduNames[i * 2 + 1];
          
          return {
            id: i + 1,
            user: {
              first_name: firstName,
              last_name: lastName
            },
            blood_group: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-'][i % 8],
            emergency_contact: `555-${(i + 1).toString().padStart(4, '0')}`,
            allergies: i % 10 === 0 ? 'Penicillin' : i % 5 === 0 ? 'Dust' : 'None',
            phone: `555-${(i + 1).toString().padStart(4, '0')}`,
            registration_date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          };
        });
        
        sessionStorage.setItem('hospital_patients', JSON.stringify(samplePatients));
        setPatients(samplePatients);
      } else {
        setPatients(savedPatients);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching patients:', error);
      setLoading(false);
    }
  };

  const handleNewPatient = () => {
    setFormData({
      first_name: '',
      last_name: '',
      phone: '',
      blood_group: '',
      allergies: '',
      emergency_contact: ''
    });
    setShowAddForm(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.first_name && formData.last_name) {
      const newPatient = {
        id: patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1,
        user: {
          first_name: formData.first_name,
          last_name: formData.last_name
        },
        blood_group: formData.blood_group,
        emergency_contact: formData.emergency_contact,
        allergies: formData.allergies,
        phone: formData.phone,
        registration_date: new Date().toISOString().split('T')[0]
      };
      
      const updatedPatients = [...patients, newPatient];
      setPatients(updatedPatients);
      sessionStorage.setItem('hospital_patients', JSON.stringify(updatedPatients));
      window.dispatchEvent(new Event('storage'));
      
      setShowAddForm(false);
      alert('✅ Patient added successfully!');
    } else {
      alert('Please fill at least first and last name!');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleView = (patient) => {
    setCurrentPatient(patient);
    setShowSummary(true);
  };

  const handleEdit = (patient) => {
    setCurrentPatient(patient);
    setFormData({
      first_name: patient.user.first_name,
      last_name: patient.user.last_name,
      phone: patient.phone || '',
      blood_group: patient.blood_group,
      allergies: patient.allergies,
      emergency_contact: patient.emergency_contact
    });
    setShowEditForm(true);
  };

  const handleUpdatePatient = (e) => {
    e.preventDefault();
    if (formData.first_name && formData.last_name && currentPatient) {
      const updatedPatients = patients.map(p => 
        p.id === currentPatient.id ? {
          ...p,
          user: {
            first_name: formData.first_name,
            last_name: formData.last_name
          },
          blood_group: formData.blood_group,
          emergency_contact: formData.emergency_contact,
          allergies: formData.allergies,
          phone: formData.phone
        } : p
      );
      
      setPatients(updatedPatients);
      sessionStorage.setItem('hospital_patients', JSON.stringify(updatedPatients));
      window.dispatchEvent(new Event('storage'));
      
      setShowEditForm(false);
      setCurrentPatient(null);
      alert('✅ Patient updated successfully!');
    }
  };

  const handleDelete = (patientId) => {
    if (window.confirm('Are you sure you want to delete this patient?\nThis action cannot be undone.')) {
      const updatedPatients = patients.filter(p => p.id !== patientId);
      setPatients(updatedPatients);
      sessionStorage.setItem('hospital_patients', JSON.stringify(updatedPatients));
      window.dispatchEvent(new Event('storage'));
      alert('✅ Patient deleted successfully!');
    }
  };

  const totalPatients = patients.length;
  const newThisMonth = patients.filter(p => {
    const regDate = new Date(p.registration_date);
    const now = new Date();
    return regDate.getMonth() === now.getMonth() && regDate.getFullYear() === now.getFullYear();
  }).length;

  if (loading) {
    return (
      <div className="main-content">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '32px' }}>
            <div>Loading patients...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>
          👥 Patient Management
        </h1>
        <button className="btn btn-primary" onClick={handleNewPatient}>
          + Add New Patient
        </button>
      </div>

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">➕ Add New Patient</h2>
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
                    <label className="form-label">Blood Group</label>
                    <select name="blood_group" className="form-select" value={formData.blood_group} onChange={handleInputChange}>
                      <option value="">Select Blood Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Emergency Contact</label>
                    <input
                      type="text"
                      name="emergency_contact"
                      className="form-input"
                      value={formData.emergency_contact}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Allergies</label>
                    <textarea
                      name="allergies"
                      className="form-input"
                      value={formData.allergies}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="List any allergies..."
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">
                  ✅ Add Patient
                </button>
                <button type="button" className="btn btn-error" onClick={() => setShowAddForm(false)}>
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditForm && currentPatient && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">✏️ Edit Patient</h2>
              <button className="modal-close" onClick={() => setShowEditForm(false)}>×</button>
            </div>
            <form onSubmit={handleUpdatePatient}>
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
                    <label className="form-label">Blood Group</label>
                    <select name="blood_group" className="form-select" value={formData.blood_group} onChange={handleInputChange}>
                      <option value="">Select Blood Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Emergency Contact</label>
                    <input
                      type="text"
                      name="emergency_contact"
                      className="form-input"
                      value={formData.emergency_contact}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Allergies</label>
                    <textarea
                      name="allergies"
                      className="form-input"
                      value={formData.allergies}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="List any allergies..."
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">
                  💾 Update Patient
                </button>
                <button type="button" className="btn btn-error" onClick={() => setShowEditForm(false)}>
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showSummary && currentPatient && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">👤 Patient Summary</h2>
              <button className="modal-close" onClick={() => setShowSummary(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="summary-box">
                <div className="summary-item">
                  <span className="summary-label">Patient ID:</span>
                  <span className="summary-value">P{currentPatient.id.toString().padStart(4, '0')}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Full Name:</span>
                  <span className="summary-value">{currentPatient.user.first_name} {currentPatient.user.last_name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Phone:</span>
                  <span className="summary-value">{currentPatient.phone || 'Not provided'}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Blood Group:</span>
                  <span className="summary-value">
                    <span style={{ 
                      padding: '4px 8px', 
                      background: '#f1f5f9', 
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                      fontWeight: 'bold'
                    }}>
                      {currentPatient.blood_group || 'Not specified'}
                    </span>
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Emergency Contact:</span>
                  <span className="summary-value">{currentPatient.emergency_contact || 'Not provided'}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Allergies:</span>
                  <span className="summary-value">{currentPatient.allergies || 'None'}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Registration Date:</span>
                  <span className="summary-value">{currentPatient.registration_date || 'Not available'}</span>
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

      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Blood Group</th>
                <th>Emergency Contact</th>
                <th>Allergies</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(patient => (
                <tr key={patient.id}>
                  <td>P{patient.id.toString().padStart(4, '0')}</td>
                  <td>
                    <div style={{ fontWeight: '600' }}>
                      {patient.user.first_name} {patient.user.last_name}
                    </div>
                  </td>
                  <td>{patient.phone || 'N/A'}</td>
                  <td>
                    {patient.blood_group ? (
                      <span style={{ 
                        padding: '4px 8px', 
                        background: '#f1f5f9', 
                        borderRadius: '4px',
                        fontFamily: 'monospace',
                        fontWeight: 'bold'
                      }}>
                        {patient.blood_group}
                      </span>
                    ) : 'N/A'}
                  </td>
                  <td>{patient.emergency_contact || 'N/A'}</td>
                  <td>
                    <div style={{ maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {patient.allergies || 'None'}
                    </div>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleView(patient)}>
                        👁️ View
                      </button>
                      <button className="btn btn-success" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEdit(patient)}>
                        ✏️ Edit
                      </button>
                      <button className="btn btn-error" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleDelete(patient.id)}>
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {patients.length === 0 && (
          <div style={{ textAlign: 'center', padding: '32px', color: '#64748b' }}>
            No patients found. Add your first patient!
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#1e293b' }}>Patient Statistics</h3>
        <div className="grid grid-cols-3 gap-16">
          <div style={{ textAlign: 'center', padding: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '12px', color: 'white', cursor: 'pointer' }} onClick={() => alert(`Total Patients: ${totalPatients}`)}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{totalPatients}</div>
            <div>Total Patients</div>
          </div>
          <div style={{ textAlign: 'center', padding: '24px', background: 'linear-gradient(135deg, #f093fb, #f5576c)', borderRadius: '12px', color: 'white', cursor: 'pointer' }} onClick={() => alert(`New patients this month: ${newThisMonth}`)}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{newThisMonth}</div>
            <div>New This Month</div>
          </div>
          <div style={{ textAlign: 'center', padding: '24px', background: 'linear-gradient(135deg, #4facfe, #00f2fe)', borderRadius: '12px', color: 'white', cursor: 'pointer' }} onClick={() => alert('View today\'s appointments')}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>12</div>
            <div>Appointments Today</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Patients;