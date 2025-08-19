import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function PatientManagement() {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        phone: '',
        address: '',
        email: '',
    });
    const [opNumber, setOpNumber] = useState('');
    const [patients, setPatients] = useState([]);

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/patients');
            setPatients(res.data);
        } catch (error) {
            console.error('Error fetching patients:', error);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/patients', formData);
            setOpNumber(res.data.opNumber);
            toast.success('New patient registered successfully!');
            setFormData({
                name: '',
                age: '',
                gender: '',
                phone: '',
                address: '',
                email: '',
            });
            fetchPatients();
        } catch (error) {
            console.error('Error adding patient:', error);
        }
    };

    return (
        <div style={{ backgroundColor: '#3d3c3cff', color: '#f0f0f0', minHeight: '100vh', padding: '30px' }}>
            <ToastContainer />
            <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', backgroundColor: '#1e1e1e', borderRadius: '10px' }}>
                <h2 style={{ textAlign: 'center', color: '#21a7a7ff',fontWeight:'bolder' }}>New Patient Registration</h2>
                <form onSubmit={handleSubmit}>
                    <input style={inputStyle} type="text" name="name" placeholder="Patient Name" value={formData.name} onChange={handleChange} required />
                    <input style={inputStyle} type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required />
                    <select style={inputStyle} name="gender" value={formData.gender} onChange={handleChange} required>
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    <input style={inputStyle} type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
                    <input style={inputStyle} type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
                    <input style={inputStyle} type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                    <button style={buttonStyle} type="submit">Save Patient</button>
                </form>
                {opNumber && <p style={{ color: 'teal', textAlign: 'center', marginTop: '10px' }}>New OP Number: <strong>{opNumber}</strong></p>}
            </div>

            <br /><br />

            <h3 style={{ textAlign: 'center', color: '#21a7a7ff',fontWeight:'bolder' }}>Registered Patients List</h3>
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#333', color: '#21a7a7ff' }}>
                            <th style={thTdStyle}>S.No</th>
                            <th style={thTdStyle}>OP Number</th>
                            <th style={thTdStyle}>Name</th>
                            <th style={thTdStyle}>Age</th>
                            <th style={thTdStyle}>Gender</th>
                            <th style={thTdStyle}>Phone</th>
                            <th style={thTdStyle}>Email</th>
                            <th style={thTdStyle}>Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patients.map((patient, index) => (
                            <tr key={patient._id} style={{ backgroundColor: index % 2 === 0 ? '#1e1e1e' : '#252525' }}>
                                <td style={thTdStyle}>{index + 1}</td>
                                <td style={thTdStyle}>{patient.opNumber}</td>
                                <td style={thTdStyle}>{patient.name}</td>
                                <td style={thTdStyle}>{patient.age}</td>
                                <td style={thTdStyle}>{patient.gender}</td>
                                <td style={thTdStyle}>{patient.phone}</td>
                                <td style={thTdStyle}>{patient.email}</td>
                                <td style={thTdStyle}>{patient.address}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '15px',
    border: 'none',
    borderRadius: '4px',
    backgroundColor: '#2c2c2c',
    color: '#f0f0f0',
    outline: 'none',
};

const buttonStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#00bcd4',
    color: '#1e1e1e',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
};

const thTdStyle = {
    padding: '12px',
    textAlign: 'center',
    border: '1px solid #333',
};

export default PatientManagement;
