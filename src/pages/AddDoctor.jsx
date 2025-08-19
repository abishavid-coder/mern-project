import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddDoctor() {
  const [form, setForm] = useState({
    name: '',
    department: '',
    qualification: '',
    experience: '',
    contact: '',
    email: '',
    availableTime: '', // ✅ NEW FIELD
  });

  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/doctors');
      setDoctors(res.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/doctors', form);
      alert('Doctor added successfully!');
      setForm({
        name: '',
        department: '',
        qualification: '',
        experience: '',
        contact: '',
        email: '',
        availableTime: '', // ✅ reset
      });
      fetchDoctors();
    } catch (error) {
      alert('Error adding doctor.');
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this doctor?")) {
      try {
        await axios.delete(`http://localhost:5000/api/doctors/${id}`);
        alert('Doctor deleted');
        fetchDoctors();
      } catch (error) {
        alert('Error deleting doctor');
        console.error(error);
      }
    }
  };

  const formFields = [
    { label: 'Name', name: 'name' },
    { label: 'Department', name: 'department' },
    { label: 'Qualification', name: 'qualification' },
    { label: 'Experience', name: 'experience' },
    { label: 'Contact Number', name: 'contact' },
    { label: 'Email', name: 'email' },
    { label: 'Available Time', name: 'availableTime' }, // ✅ New Input
  ];

  return (
    <div
      className="outer-wrapper"
      style={{
        height: '100vh',
        overflowY: 'auto',
        backgroundColor: '#f8f9fa',
        padding: '20px'
      }}
    >
      <div className="container" style={{ maxWidth: '800px' }}>
        <h3 className="mb-4 text-center">Add Doctor</h3>
        <form onSubmit={handleSubmit} className="border p-4 bg-white rounded shadow-sm">
          {formFields.map(({ label, name }) => (
            <div className="mb-3" key={name}>
              <label className="form-label">{label}</label>
              <input
                type="text"
                className="form-control"
                name={name}
                value={form[name]}
                onChange={handleChange}
                required
              />
            </div>
          ))}
          <button type="submit" className="btn btn-success w-100">Add Doctor</button>
        </form>

        <hr className="my-5" />

        <h4 className="mb-4">Doctor List</h4>
        {doctors.length === 0 ? (
          <p className="text-muted">No doctors found.</p>
        ) : (
          <div className="list-group">
            {doctors.map((doc) => (
              <div
                key={doc._id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{doc.name}</strong> ({doc.department}) – {doc.qualification}<br />
                  <span className="text-muted">Available: {doc.availableTime}</span>
                </div>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(doc._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AddDoctor;
