import React, { useState, useEffect } from 'react';

const MedicalRecords = () => {
  const [records, setRecords] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    patient_id: '',
    doctor_id: '',
    symptoms: '',
    diagnosis: '',
    treatment: '',
    medications: '',
    notes: '',
    follow_up_date: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    try {
      const savedRecords = JSON.parse(sessionStorage.getItem('hospital_medical_records') || '[]');
      const savedPatients = JSON.parse(sessionStorage.getItem('hospital_patients') || '[]');
      const savedDoctors = JSON.parse(sessionStorage.getItem('hospital_doctors') || '[]');
      
      setRecords(savedRecords);
      setPatients(savedPatients);
      setDoctors(savedDoctors);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleNewRecord = () => {
    setFormData({
      patient_id: '',
      doctor_id: '',
      symptoms: '',
      diagnosis: '',
      treatment: '',
      medications: '',
      notes: '',
      follow_up_date: ''
    });
    setShowAddForm(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.patient_id && formData.doctor_id && formData.diagnosis) {
      const selectedPatient = patients.find(p => p.id == formData.patient_id);
      const selectedDoctor = doctors.find(d => d.id == formData.doctor_id);
      
      const newRecord = {
        id: records.length > 0 ? Math.max(...records.map(r => r.id)) + 1 : 1,
        patient_id: formData.patient_id,
        doctor_id: formData.doctor_id,
        patient_name: selectedPatient ? `${selectedPatient.user.first_name} ${selectedPatient.user.last_name}` : 'Unknown Patient',
        doctor_name: selectedDoctor ? `Dr. ${selectedDoctor.user.first_name} ${selectedDoctor.user.last_name}` : 'Unknown Doctor',
        record_date: new Date().toISOString().split('T')[0],
        symptoms: formData.symptoms,
        diagnosis: formData.diagnosis,
        treatment: formData.treatment,
        medications: formData.medications,
        notes: formData.notes,
        follow_up_date: formData.follow_up_date,
        status: 'active'
      };
      
      const updatedRecords = [...records, newRecord];
      setRecords(updatedRecords);
      sessionStorage.setItem('hospital_medical_records', JSON.stringify(updatedRecords));
      
      setShowAddForm(false);
      alert('✅ Medical record added successfully!');
    } else {
      alert('Please fill all required fields!');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleView = (record) => {
    setCurrentRecord(record);
    setShowSummary(true);
  };

  const handleEdit = (record) => {
    setCurrentRecord(record);
    setFormData({
      patient_id: record.patient_id,
      doctor_id: record.doctor_id,
      symptoms: record.symptoms,
      diagnosis: record.diagnosis,
      treatment: record.treatment,
      medications: record.medications,
      notes: record.notes,
      follow_up_date: record.follow_up_date
    });
    setShowEditForm(true);
  };

  const handleUpdateRecord = (e) => {
    e.preventDefault();
    if (formData.patient_id && formData.doctor_id && formData.diagnosis && currentRecord) {
      const selectedPatient = patients.find(p => p.id == formData.patient_id);
      const selectedDoctor = doctors.find(d => d.id == formData.doctor_id);
      
      const updatedRecords = records.map(r => 
        r.id === currentRecord.id ? {
          ...r,
          patient_id: formData.patient_id,
          doctor_id: formData.doctor_id,
          patient_name: selectedPatient ? `${selectedPatient.user.first_name} ${selectedPatient.user.last_name}` : 'Unknown Patient',
          doctor_name: selectedDoctor ? `Dr. ${selectedDoctor.user.first_name} ${selectedDoctor.user.last_name}` : 'Unknown Doctor',
          symptoms: formData.symptoms,
          diagnosis: formData.diagnosis,
          treatment: formData.treatment,
          medications: formData.medications,
          notes: formData.notes,
          follow_up_date: formData.follow_up_date
        } : r
      );
      
      setRecords(updatedRecords);
      sessionStorage.setItem('hospital_medical_records', JSON.stringify(updatedRecords));
      
      setShowEditForm(false);
      setCurrentRecord(null);
      alert('✅ Medical record updated successfully!');
    }
  };

  const handleDelete = (recordId) => {
    if (window.confirm('Are you sure you want to delete this medical record?\nThis action cannot be undone.')) {
      const updatedRecords = records.filter(r => r.id !== recordId);
      setRecords(updatedRecords);
      sessionStorage.setItem('hospital_medical_records', JSON.stringify(updatedRecords));
      alert('✅ Medical record deleted successfully!');
    }
  };

  const filteredRecords = records.filter(record =>
    record.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.doctor_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="main-content">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '32px' }}>
            <div>Loading medical records...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>
          💊 Medical Records
        </h1>
        <button className="btn btn-primary" onClick={handleNewRecord}>
          + Add New Record
        </button>
      </div>

      <div className="search-filter-container">
        <div className="search-box">
          <div className="search-icon">🔍</div>
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search records by patient, doctor, or diagnosis..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">➕ Add Medical Record</h2>
              <button className="modal-close" onClick={() => setShowAddForm(false)}>×</button>
            </div>
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Select Patient *</label>
                    <select name="patient_id" className="form-select" value={formData.patient_id} onChange={handleInputChange} required>
                      <option value="">Choose Patient</option>
                      {patients.map(patient => (
                        <option key={patient.id} value={patient.id}>
                          {patient.user.first_name} {patient.user.last_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Select Doctor *</label>
                    <select name="doctor_id" className="form-select" value={formData.doctor_id} onChange={handleInputChange} required>
                      <option value="">Choose Doctor</option>
                      {doctors.map(doctor => (
                        <option key={doctor.id} value={doctor.id}>
                          Dr. {doctor.user.first_name} {doctor.user.last_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Symptoms & Complaints</label>
                    <textarea
                      name="symptoms"
                      className="form-input"
                      value={formData.symptoms}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Describe patient symptoms and complaints..."
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Diagnosis *</label>
                    <textarea
                      name="diagnosis"
                      className="form-input"
                      value={formData.diagnosis}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Enter medical diagnosis..."
                      required
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Treatment Plan</label>
                    <textarea
                      name="treatment"
                      className="form-input"
                      value={formData.treatment}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Describe treatment plan and procedures..."
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Medications Prescribed</label>
                    <textarea
                      name="medications"
                      className="form-input"
                      value={formData.medications}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="List prescribed medications with dosage..."
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Doctor's Notes</label>
                    <textarea
                      name="notes"
                      className="form-input"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Additional notes, observations, or recommendations..."
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Follow-up Date</label>
                    <input
                      type="date"
                      name="follow_up_date"
                      className="form-input"
                      value={formData.follow_up_date}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">
                  ✅ Add Record
                </button>
                <button type="button" className="btn btn-error" onClick={() => setShowAddForm(false)}>
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditForm && currentRecord && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">✏️ Edit Medical Record</h2>
              <button className="modal-close" onClick={() => setShowEditForm(false)}>×</button>
            </div>
            <form onSubmit={handleUpdateRecord}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Select Patient *</label>
                    <select name="patient_id" className="form-select" value={formData.patient_id} onChange={handleInputChange} required>
                      <option value="">Choose Patient</option>
                      {patients.map(patient => (
                        <option key={patient.id} value={patient.id}>
                          {patient.user.first_name} {patient.user.last_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Select Doctor *</label>
                    <select name="doctor_id" className="form-select" value={formData.doctor_id} onChange={handleInputChange} required>
                      <option value="">Choose Doctor</option>
                      {doctors.map(doctor => (
                        <option key={doctor.id} value={doctor.id}>
                          Dr. {doctor.user.first_name} {doctor.user.last_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Symptoms & Complaints</label>
                    <textarea
                      name="symptoms"
                      className="form-input"
                      value={formData.symptoms}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Describe patient symptoms and complaints..."
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Diagnosis *</label>
                    <textarea
                      name="diagnosis"
                      className="form-input"
                      value={formData.diagnosis}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Enter medical diagnosis..."
                      required
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Treatment Plan</label>
                    <textarea
                      name="treatment"
                      className="form-input"
                      value={formData.treatment}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Describe treatment plan and procedures..."
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Medications Prescribed</label>
                    <textarea
                      name="medications"
                      className="form-input"
                      value={formData.medications}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="List prescribed medications with dosage..."
                    />
                  </div>
                  <div className="form-group form-full-width">
                    <label className="form-label">Doctor's Notes</label>
                    <textarea
                      name="notes"
                      className="form-input"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Additional notes, observations, or recommendations..."
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Follow-up Date</label>
                    <input
                      type="date"
                      name="follow_up_date"
                      className="form-input"
                      value={formData.follow_up_date}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">
                  💾 Update Record
                </button>
                <button type="button" className="btn btn-error" onClick={() => setShowEditForm(false)}>
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showSummary && currentRecord && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">💊 Medical Record Summary</h2>
              <button className="modal-close" onClick={() => setShowSummary(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="summary-box">
                <div className="summary-item">
                  <span className="summary-label">Record ID:</span>
                  <span className="summary-value">MR{currentRecord.id.toString().padStart(4, '0')}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Patient:</span>
                  <span className="summary-value">{currentRecord.patient_name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Doctor:</span>
                  <span className="summary-value">{currentRecord.doctor_name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Record Date:</span>
                  <span className="summary-value">{currentRecord.record_date}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Follow-up Date:</span>
                  <span className="summary-value">{currentRecord.follow_up_date || 'Not scheduled'}</span>
                </div>
                <div className="summary-item form-full-width">
                  <span className="summary-label">Symptoms:</span>
                  <span className="summary-value">{currentRecord.symptoms || 'Not specified'}</span>
                </div>
                <div className="summary-item form-full-width">
                  <span className="summary-label">Diagnosis:</span>
                  <span className="summary-value">{currentRecord.diagnosis}</span>
                </div>
                <div className="summary-item form-full-width">
                  <span className="summary-label">Treatment:</span>
                  <span className="summary-value">{currentRecord.treatment || 'Not specified'}</span>
                </div>
                <div className="summary-item form-full-width">
                  <span className="summary-label">Medications:</span>
                  <span className="summary-value">{currentRecord.medications || 'Not specified'}</span>
                </div>
                <div className="summary-item form-full-width">
                  <span className="summary-label">Notes:</span>
                  <span className="summary-value">{currentRecord.notes || 'No additional notes'}</span>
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
                <th>Record ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Diagnosis</th>
                <th>Treatment</th>
                <th>Follow-up</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map(record => (
                <tr key={record.id}>
                  <td>MR{record.id.toString().padStart(4, '0')}</td>
                  <td style={{ fontWeight: '600' }}>{record.patient_name}</td>
                  <td>{record.doctor_name}</td>
                  <td>{record.record_date}</td>
                  <td>
                    <div style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {record.diagnosis}
                    </div>
                  </td>
                  <td>
                    <div style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {record.treatment || 'Not specified'}
                    </div>
                  </td>
                  <td>
                    {record.follow_up_date ? (
                      <span style={{ color: '#059669', fontWeight: '600' }}>{record.follow_up_date}</span>
                    ) : (
                      <span style={{ color: '#64748b' }}>Not scheduled</span>
                    )}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleView(record)}>
                        👁️ View
                      </button>
                      <button className="btn btn-success" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEdit(record)}>
                        ✏️ Edit
                      </button>
                      <button className="btn btn-error" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleDelete(record.id)}>
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRecords.length === 0 && (
          <div style={{ textAlign: 'center', padding: '32px', color: '#64748b' }}>
            {searchTerm ? 'No medical records found for your search.' : 'No medical records found. Add your first record!'}
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#1e293b' }}>Record Statistics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={{ textAlign: 'center', padding: '16px', background: '#f1f5f9', borderRadius: '8px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>{records.length}</div>
            <div style={{ color: '#64748b' }}>Total Records</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: '#f1f5f9', borderRadius: '8px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
              {records.filter(r => {
                const recordDate = new Date(r.record_date);
                const now = new Date();
                return recordDate.getMonth() === now.getMonth() && recordDate.getFullYear() === now.getFullYear();
              }).length}
            </div>
            <div style={{ color: '#64748b' }}>This Month</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: '#f1f5f9', borderRadius: '8px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>
              {records.filter(r => r.follow_up_date).length}
            </div>
            <div style={{ color: '#64748b' }}>Follow-up Needed</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: '#f1f5f9', borderRadius: '8px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ef4444' }}>
              {records.filter(r => r.status === 'active').length}
            </div>
            <div style={{ color: '#64748b' }}>Active</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalRecords;