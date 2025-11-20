import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [currentAppointment, setCurrentAppointment] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: ''
  });
  const [formData, setFormData] = useState({
    patient_id: '',
    doctor_id: '',
    appointment_date: '',
    appointment_time: '',
    symptoms: '',
    consultation_fee: 500
  });

  const location = useLocation();
  const navigate = useNavigate();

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
    if (location.state?.showForm) {
      setShowAddForm(true);
      if (location.state.preSelectedDepartment) {
        setSelectedDepartment(location.state.preSelectedDepartment);
        filterDoctorsByDepartment(location.state.preSelectedDepartment);
      }
      if (location.state.preSelectedDoctor) {
        setFormData(prev => ({ ...prev, doctor_id: location.state.preSelectedDoctor }));
      }
    }
    fetchData();
  }, [location]);

  useEffect(() => {
    if (selectedDepartment) {
      filterDoctorsByDepartment(selectedDepartment);
    } else {
      setFilteredDoctors(doctors);
    }
  }, [selectedDepartment, doctors]);

  const filterDoctorsByDepartment = (department) => {
    const filtered = doctors.filter(doctor => 
      doctor.specialization === department || doctor.department === department
    );
    setFilteredDoctors(filtered);
  };

  const fetchData = () => {
    try {
      const savedAppointments = JSON.parse(sessionStorage.getItem('hospital_appointments') || '[]');
      const savedPatients = JSON.parse(sessionStorage.getItem('hospital_patients') || '[]');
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
      
      setAppointments(savedAppointments);
      setPatients(savedPatients);
      setDoctors(processedDoctors);
      setFilteredDoctors(processedDoctors);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const createSampleDoctors = () => {
    const sampleDoctors = [];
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

  const handleNewAppointment = () => {
    setFormData({
      patient_id: '',
      doctor_id: '',
      appointment_date: '',
      appointment_time: '',
      symptoms: '',
      consultation_fee: 500
    });
    setSelectedDepartment('');
    setShowAddForm(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.patient_id && formData.doctor_id && formData.appointment_date && formData.appointment_time) {
      const selectedPatient = patients.find(p => p.id == formData.patient_id);
      const selectedDoctor = doctors.find(d => d.id == formData.doctor_id);
      
      const patientName = selectedPatient ? 
        `${selectedPatient.user?.first_name || 'Unknown'} ${selectedPatient.user?.last_name || 'Patient'}` : 
        'Unknown Patient';
      
      const doctorName = selectedDoctor ? 
        `Dr. ${selectedDoctor.user?.first_name || 'Unknown'} ${selectedDoctor.user?.last_name || 'Doctor'}` : 
        'Unknown Doctor';
      
      const newAppointment = {
        id: appointments.length > 0 ? Math.max(...appointments.map(a => a.id)) + 1 : 1,
        patient_id: formData.patient_id,
        doctor_id: formData.doctor_id,
        patient_name: patientName,
        doctor_name: doctorName,
        appointment_date: formData.appointment_date,
        appointment_time: formData.appointment_time,
        symptoms: formData.symptoms,
        status: 'scheduled',
        payment_status: 'pending',
        payment_method: '',
        amount_paid: 0,
        consultation_fee: selectedDoctor?.consultation_fee || formData.consultation_fee,
        created_at: new Date().toISOString()
      };
      
      setCurrentAppointment(newAppointment);
      setShowAddForm(false);
      setShowPayment(true);
    } else {
      alert('Please fill all required fields!');
    }
  };

  const handlePayment = () => {
    if (currentAppointment && selectedPayment) {
      // Validate payment details for non-cash methods
      if (selectedPayment !== 'cash') {
        if (!paymentDetails.cardNumber || !paymentDetails.expiryDate || !paymentDetails.cvv || !paymentDetails.cardHolder) {
          alert('Please fill all payment details!');
          return;
        }
      }

      const updatedAppointment = {
        ...currentAppointment,
        payment_method: selectedPayment,
        payment_status: 'paid',
        amount_paid: currentAppointment.consultation_fee,
        status: 'confirmed'
      };
      
      const updatedAppointments = [...appointments, updatedAppointment];
      setAppointments(updatedAppointments);
      sessionStorage.setItem('hospital_appointments', JSON.stringify(updatedAppointments));
      window.dispatchEvent(new Event('storage'));
      
      setShowPayment(false);
      setCurrentAppointment(updatedAppointment);
      setShowSummary(true);
      setSelectedPayment('');
      setPaymentDetails({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardHolder: ''
      });
      
      alert('✅ Payment successful! Appointment confirmed.');
    } else {
      alert('Please select a payment method!');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'doctor_id' && value) {
      const selectedDoctor = doctors.find(d => d.id == value);
      if (selectedDoctor) {
        setFormData(prev => ({
          ...prev,
          consultation_fee: selectedDoctor.consultation_fee || 500
        }));
      }
    }
  };

  const handlePaymentInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails({
      ...paymentDetails,
      [name]: value
    });
  };

  const handleDepartmentChange = (e) => {
    const department = e.target.value;
    setSelectedDepartment(department);
    setFormData(prev => ({ ...prev, doctor_id: '' }));
    filterDoctorsByDepartment(department);
  };

  const handleView = (appointment) => {
    setCurrentAppointment(appointment);
    setShowSummary(true);
  };

  const handleEdit = (appointment) => {
    setCurrentAppointment(appointment);
    const doctor = doctors.find(d => d.id == appointment.doctor_id);
    setSelectedDepartment(doctor?.specialization || '');
    setFormData({
      patient_id: appointment.patient_id,
      doctor_id: appointment.doctor_id,
      appointment_date: appointment.appointment_date,
      appointment_time: appointment.appointment_time,
      symptoms: appointment.symptoms,
      consultation_fee: appointment.consultation_fee
    });
    setShowAddForm(true);
  };

  const handleDelete = (appointmentId) => {
    if (window.confirm('Are you sure you want to delete this appointment?\nThis action cannot be undone.')) {
      const updatedAppointments = appointments.filter(a => a.id !== appointmentId);
      setAppointments(updatedAppointments);
      sessionStorage.setItem('hospital_appointments', JSON.stringify(updatedAppointments));
      window.dispatchEvent(new Event('storage'));
      alert('✅ Appointment deleted successfully!');
    }
  };

  const handleStatusUpdate = (appointmentId, newStatus) => {
    const updatedAppointments = appointments.map(a => 
      a.id === appointmentId ? { ...a, status: newStatus } : a
    );
    setAppointments(updatedAppointments);
    sessionStorage.setItem('hospital_appointments', JSON.stringify(updatedAppointments));
    window.dispatchEvent(new Event('storage'));
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      scheduled: { class: 'status-badge-scheduled', text: 'Scheduled' },
      confirmed: { class: 'status-badge-confirmed', text: 'Confirmed' },
      completed: { class: 'status-badge-completed', text: 'Completed' },
      cancelled: { class: 'status-badge-cancelled', text: 'Cancelled' }
    };
    
    const config = statusConfig[status] || statusConfig.scheduled;
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  const getPaymentBadge = (status) => {
    const statusConfig = {
      pending: { class: 'payment-badge-pending', text: 'Pending' },
      paid: { class: 'payment-badge-paid', text: 'Paid' },
      failed: { class: 'payment-badge-failed', text: 'Failed' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  const renderPatientName = (patient) => {
    if (!patient) return 'Unknown Patient';
    if (patient.user && typeof patient.user === 'object') {
      return `${patient.user.first_name || ''} ${patient.user.last_name || ''}`.trim() || 'Unknown Patient';
    }
    return 'Unknown Patient';
  };

  const renderDoctorName = (doctor) => {
    if (!doctor) return 'Unknown Doctor';
    if (doctor.user && typeof doctor.user === 'object') {
      return `Dr. ${doctor.user.first_name || ''} ${doctor.user.last_name || ''}`.trim() || 'Unknown Doctor';
    }
    return 'Unknown Doctor';
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '32px' }}>
            <div>Loading appointments...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>
          📅 Appointments Management
        </h1>
        <button className="btn btn-primary" onClick={handleNewAppointment}>
          + Book Appointment
        </button>
      </div>

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">
                {currentAppointment ? '✏️ Edit Appointment' : '➕ Book New Appointment'}
              </h2>
              <button className="modal-close" onClick={() => {
                setShowAddForm(false);
                setCurrentAppointment(null);
                setSelectedDepartment('');
              }}>×</button>
            </div>
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="advanced-form">
                  <div className="form-section">
                    <div className="form-section-title">👤 Patient Information</div>
                    <div className="form-grid">
                      <div className="form-group form-full-width">
                        <label className="form-label">Select Patient *</label>
                        <select name="patient_id" className="form-select" value={formData.patient_id} onChange={handleInputChange} required>
                          <option value="">Choose Patient</option>
                          {patients.map(patient => (
                            <option key={patient.id} value={patient.id}>
                              {renderPatientName(patient)} (P{patient.id?.toString().padStart(4, '0') || '0000'})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <div className="form-section-title">🩺 Doctor Information</div>
                    <div className="form-grid">
                      <div className="form-group form-full-width">
                        <label className="form-label">Select Department *</label>
                        <select 
                          className="form-select" 
                          value={selectedDepartment} 
                          onChange={handleDepartmentChange}
                          required
                        >
                          <option value="">Choose Department First</option>
                          {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                          ))}
                        </select>
                      </div>
                      
                      {selectedDepartment && (
                        <div className="form-group form-full-width">
                          <label className="form-label">Select Doctor *</label>
                          <select name="doctor_id" className="form-select" value={formData.doctor_id} onChange={handleInputChange} required>
                            <option value="">Choose Doctor from {selectedDepartment}</option>
                            {filteredDoctors.map(doctor => (
                              <option key={doctor.id} value={doctor.id}>
                                {renderDoctorName(doctor)} - {doctor.experience || 0} yrs exp. (₹{doctor.consultation_fee || 500})
                              </option>
                            ))}
                          </select>
                          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '8px' }}>
                            {filteredDoctors.length} doctors available in {selectedDepartment}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="form-section">
                    <div className="form-section-title">📅 Appointment Details</div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Date *</label>
                        <input
                          type="date"
                          name="appointment_date"
                          className="form-input"
                          value={formData.appointment_date}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Time *</label>
                        <input
                          type="time"
                          name="appointment_time"
                          className="form-input"
                          value={formData.appointment_time}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="form-group form-full-width">
                        <label className="form-label">Consultation Fee</label>
                        <div style={{ padding: '12px', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                          <span className="currency" style={{ fontSize: '18px', fontWeight: 'bold' }}>
                            ₹{formData.consultation_fee}
                          </span>
                          <span style={{ color: '#64748b', fontSize: '14px', marginLeft: '8px' }}>
                            (Based on selected doctor)
                          </span>
                        </div>
                      </div>
                      <div className="form-group form-full-width">
                        <label className="form-label">Symptoms & Notes</label>
                        <textarea
                          name="symptoms"
                          className="form-input"
                          value={formData.symptoms}
                          onChange={handleInputChange}
                          rows="4"
                          placeholder="Describe patient symptoms, concerns, or any special notes..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary" disabled={!selectedDepartment || !formData.doctor_id}>
                  {currentAppointment ? '💾 Update Appointment' : '👉 Proceed to Payment'}
                </button>
                <button type="button" className="btn btn-error" onClick={() => {
                  setShowAddForm(false);
                  setCurrentAppointment(null);
                  setSelectedDepartment('');
                }}>
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPayment && currentAppointment && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">💳 Payment Processing</h2>
              <button className="modal-close" onClick={() => {
                setShowPayment(false);
                setSelectedPayment('');
                setPaymentDetails({
                  cardNumber: '',
                  expiryDate: '',
                  cvv: '',
                  cardHolder: ''
                });
              }}>×</button>
            </div>
            <div className="modal-body">
              <div className="summary-box">
                <div className="summary-item">
                  <span className="summary-label">Appointment For:</span>
                  <span className="summary-value">{currentAppointment.patient_name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Doctor:</span>
                  <span className="summary-value">{currentAppointment.doctor_name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Date & Time:</span>
                  <span className="summary-value">{currentAppointment.appointment_date} at {currentAppointment.appointment_time}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Amount to Pay:</span>
                  <span className="summary-value">
                    <span className="currency" style={{ fontSize: '18px', fontWeight: 'bold' }}>
                      ₹{currentAppointment.consultation_fee}
                    </span>
                  </span>
                </div>
              </div>

              <h3 style={{ margin: '20px 0 12px 0', color: '#1e293b' }}>Select Payment Method</h3>
              <div className="payment-methods">
                <div 
                  className={`payment-method ${selectedPayment === 'cash' ? 'selected' : ''}`}
                  onClick={() => setSelectedPayment('cash')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="payment-icon">💵</div>
                  <div>
                    <div style={{ fontWeight: '600' }}>Cash</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>Pay at hospital</div>
                  </div>
                </div>
                <div 
                  className={`payment-method ${selectedPayment === 'card' ? 'selected' : ''}`}
                  onClick={() => setSelectedPayment('card')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="payment-icon">💳</div>
                  <div>
                    <div style={{ fontWeight: '600' }}>Credit/Debit Card</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>Visa, MasterCard, RuPay</div>
                  </div>
                </div>
                <div 
                  className={`payment-method ${selectedPayment === 'upi' ? 'selected' : ''}`}
                  onClick={() => setSelectedPayment('upi')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="payment-icon">📱</div>
                  <div>
                    <div style={{ fontWeight: '600' }}>UPI</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>PhonePe, GPay, Paytm</div>
                  </div>
                </div>
                <div 
                  className={`payment-method ${selectedPayment === 'netbanking' ? 'selected' : ''}`}
                  onClick={() => setSelectedPayment('netbanking')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="payment-icon">🏦</div>
                  <div>
                    <div style={{ fontWeight: '600' }}>Net Banking</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>All major banks</div>
                  </div>
                </div>
              </div>

              {selectedPayment && selectedPayment !== 'cash' && (
                <div className="payment-details">
                  <h4 style={{ marginBottom: '12px', color: '#1e293b' }}>Payment Details</h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Card Number</label>
                      <input 
                        type="text" 
                        name="cardNumber"
                        className="form-input" 
                        placeholder="1234 5678 9012 3456" 
                        value={paymentDetails.cardNumber}
                        onChange={handlePaymentInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Expiry Date</label>
                      <input 
                        type="text" 
                        name="expiryDate"
                        className="form-input" 
                        placeholder="MM/YY" 
                        value={paymentDetails.expiryDate}
                        onChange={handlePaymentInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">CVV</label>
                      <input 
                        type="text" 
                        name="cvv"
                        className="form-input" 
                        placeholder="123" 
                        value={paymentDetails.cvv}
                        onChange={handlePaymentInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Card Holder Name</label>
                      <input 
                        type="text" 
                        name="cardHolder"
                        className="form-input" 
                        placeholder="John Doe" 
                        value={paymentDetails.cardHolder}
                        onChange={handlePaymentInputChange}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-success" 
                onClick={handlePayment}
                disabled={!selectedPayment}
                style={{ cursor: selectedPayment ? 'pointer' : 'not-allowed' }}
              >
                ✅ Pay ₹{currentAppointment.consultation_fee} & Confirm
              </button>
              <button className="btn btn-error" onClick={() => {
                setShowPayment(false);
                setSelectedPayment('');
                setPaymentDetails({
                  cardNumber: '',
                  expiryDate: '',
                  cvv: '',
                  cardHolder: ''
                });
              }}>
                ❌ Cancel Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {showSummary && currentAppointment && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">📋 Appointment Summary</h2>
              <button className="modal-close" onClick={() => setShowSummary(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="summary-box">
                <div className="summary-item">
                  <span className="summary-label">Appointment ID:</span>
                  <span className="summary-value">APT{currentAppointment.id.toString().padStart(4, '0')}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Patient Name:</span>
                  <span className="summary-value">{currentAppointment.patient_name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Doctor:</span>
                  <span className="summary-value">{currentAppointment.doctor_name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Date & Time:</span>
                  <span className="summary-value">{currentAppointment.appointment_date} at {currentAppointment.appointment_time}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Status:</span>
                  <span className="summary-value">
                    {getStatusBadge(currentAppointment.status)}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Payment Status:</span>
                  <span className="summary-value">
                    {getPaymentBadge(currentAppointment.payment_status)}
                    {currentAppointment.payment_method && ` via ${currentAppointment.payment_method}`}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Amount Paid:</span>
                  <span className="summary-value">
                    <span className="currency">₹{currentAppointment.amount_paid || 0}</span>
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Consultation Fee:</span>
                  <span className="summary-value">
                    <span className="currency">₹{currentAppointment.consultation_fee}</span>
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Symptoms:</span>
                  <span className="summary-value">{currentAppointment.symptoms || 'Not specified'}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Booked On:</span>
                  <span className="summary-value">
                    {new Date(currentAppointment.created_at).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setShowSummary(false)}>
                Close
              </button>
              {currentAppointment.status === 'scheduled' && (
                <button className="btn btn-success" onClick={() => {
                  handleStatusUpdate(currentAppointment.id, 'confirmed');
                  setShowSummary(false);
                }}>
                  Confirm Appointment
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Appointment ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(appointment => (
                <tr key={appointment.id}>
                  <td>APT{appointment.id.toString().padStart(4, '0')}</td>
                  <td style={{ fontWeight: '600' }}>{appointment.patient_name}</td>
                  <td>{appointment.doctor_name}</td>
                  <td>
                    <div>{appointment.appointment_date}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>{appointment.appointment_time}</div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {getStatusBadge(appointment.status)}
                      <select 
                        value={appointment.status} 
                        onChange={(e) => handleStatusUpdate(appointment.id, e.target.value)}
                        style={{ padding: '4px', borderRadius: '4px', border: '1px solid #e2e8f0', fontSize: '12px', cursor: 'pointer' }}
                      >
                        <option value="scheduled">Scheduled</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </td>
                  <td>{getPaymentBadge(appointment.payment_status)}</td>
                  <td>
                    <span className="currency">₹{appointment.amount_paid || 0}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '12px', cursor: 'pointer' }} onClick={() => handleView(appointment)}>
                        👁️ View
                      </button>
                      <button className="btn btn-success" style={{ padding: '6px 12px', fontSize: '12px', cursor: 'pointer' }} onClick={() => handleEdit(appointment)}>
                        ✏️ Edit
                      </button>
                      <button className="btn btn-error" style={{ padding: '6px 12px', fontSize: '12px', cursor: 'pointer' }} onClick={() => handleDelete(appointment.id)}>
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {appointments.length === 0 && (
          <div style={{ textAlign: 'center', padding: '32px', color: '#64748b' }}>
            No appointments found. <a href="#" onClick={handleNewAppointment} style={{color: '#2563eb', cursor: 'pointer'}}>Book your first appointment!</a>
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#1e293b' }}>Appointment Analytics</h3>
        <div className="grid grid-cols-4 gap-16">
          <div style={{ textAlign: 'center', padding: '16px', background: '#dbeafe', borderRadius: '8px', cursor: 'pointer' }} onClick={() => alert(`Scheduled appointments: ${appointments.filter(a => a.status === 'scheduled').length}`)}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>{appointments.filter(a => a.status === 'scheduled').length}</div>
            <div style={{ color: '#64748b' }}>Scheduled</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: '#dcfce7', borderRadius: '8px', cursor: 'pointer' }} onClick={() => alert(`Confirmed appointments: ${appointments.filter(a => a.status === 'confirmed').length}`)}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>{appointments.filter(a => a.status === 'confirmed').length}</div>
            <div style={{ color: '#64748b' }}>Confirmed</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: '#fef3c7', borderRadius: '8px', cursor: 'pointer' }} onClick={() => alert(`Completed appointments: ${appointments.filter(a => a.status === 'completed').length}`)}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>{appointments.filter(a => a.status === 'completed').length}</div>
            <div style={{ color: '#64748b' }}>Completed</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: '#fee2e2', borderRadius: '8px', cursor: 'pointer' }} onClick={() => alert(`Cancelled appointments: ${appointments.filter(a => a.status === 'cancelled').length}`)}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ef4444' }}>{appointments.filter(a => a.status === 'cancelled').length}</div>
            <div style={{ color: '#64748b' }}>Cancelled</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointments;