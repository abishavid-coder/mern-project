import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function AdminDashboard() {
    const [appointments, setAppointments] = useState([]);
    const [showAppointments, setShowAppointments] = useState(false);

    const fetchAppointments = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/appointments');
            setAppointments(res.data);
        } catch (error) {
            console.error("Failed to fetch appointments:", error);
        }
    };

    const handleShowAppointments = () => {
        fetchAppointments();
        setShowAppointments(true);
    };

    return (
        <div style={{ 
            minHeight: '100vh',
            backgroundColor: '#1e1e1e',
            color: '#f5f5f5',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: showAppointments ? 'flex-start' : 'center',
            padding: showAppointments ? '50px' : '0',
        }}>
            <h2 style={{ color: '#21a7a7ff', fontSize: '60px', marginBottom: showAppointments ? '40px' : '20px' }}>
                Admin Dashboard
            </h2>

            {!showAppointments && (
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginBottom: '30px' }}>
                    <button
                        onClick={handleShowAppointments}
                        style={buttonStyle('#00bcd4', '#1e1e1e')}
                        onMouseOver={(e) => e.target.style.opacity = 0.8}
                        onMouseOut={(e) => e.target.style.opacity = 1}
                    >
                        View Appointments
                    </button>

                    <Link to="/patients">
                        <button
                            style={buttonStyle('#4caf50', '#fff')}
                            onMouseOver={(e) => e.target.style.opacity = 0.8}
                            onMouseOut={(e) => e.target.style.opacity = 1}
                        >
                            Register New Patient
                        </button>
                    </Link>

                    <Link to="/add-doctor">
                        <button
                            style={buttonStyle('#f57c00', '#fff')}
                            onMouseOver={(e) => e.target.style.opacity = 0.8}
                            onMouseOut={(e) => e.target.style.opacity = 1}
                        >
                            Add Doctor
                        </button>
                    </Link>
                </div>
            )}

            {showAppointments && (
                <div style={{ width: '100%', maxWidth: '1000px' }}>
                    <h4 style={{ color: '#21a7a7ff', textAlign: 'center', marginBottom: '20px', fontWeight: 'bolder', fontSize: '40px' }}>
                        📋 Booked Appointments
                    </h4>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead style={{ backgroundColor: '#333', color: '#21a7a7ff' }}>
                                <tr>
                                    <th style={thStyle}>Name</th>
                                    <th style={thStyle}>Phone</th>
                                    <th style={thStyle}>Email</th>
                                    <th style={thStyle}>Date</th>
                                    <th style={thStyle}>Doctor</th>
                                    <th style={thStyle}>Department</th>
                                    <th style={thStyle}>Message</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.length > 0 ? (
                                    appointments.map((app, index) => (
                                        <tr key={index} style={{ borderBottom: '1px solid #444' }}>
                                            <td style={tdStyle}>{app.name}</td>
                                            <td style={tdStyle}>{app.phone}</td>
                                            <td style={tdStyle}>{app.email}</td>
                                            <td style={tdStyle}>{app.date}</td>
                                            <td style={tdStyle}>{app.doctor}</td>
                                            <td style={tdStyle}>{app.department}</td>
                                            <td style={tdStyle}>{app.message}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" style={{ textAlign: 'center', padding: '10px' }}>No appointments found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

const buttonStyle = (bgColor, color) => ({
    backgroundColor: bgColor,
    color: color,
    border: 'none',
    padding: '15px 35px',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '1rem',
    cursor: 'pointer'
});

const thStyle = {
    padding: '10px',
    border: '1px solid #444',
};

const tdStyle = {
    padding: '10px',
    border: '1px solid #444',
};

export default AdminDashboard;
