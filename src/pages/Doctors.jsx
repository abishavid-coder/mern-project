import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from "../components/Navbar";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css';

function Doctor() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/doctors')
      .then(res => setDoctors(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
  
    
    
    <div>
      <Navbar />

      {/* 🔷 Banner */}
      <div className="bg-dark text-white text-center py-5 mb-5 shadow-lg">
        <h1 className="display-4 fw-bold animate__animated animate__fadeInDown">Meet Our Expert Doctors</h1>
        <p className="lead animate__animated animate__fadeInUp">Dedicated professionals from every department</p>
      </div>

      {/* 🟢 Doctor Cards */}
      <div className="container">
        <div className="row g-4">
          {doctors.map((doc, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 doctor-card shadow-lg border-0 animate__animated animate__fadeInUp">
                <div className="card-body">
                  <h4 className="fw-bold">{doc.name}</h4>
                  <p className="text-muted mb-2">{doc.department}</p>
                  <hr />
                  <p><strong>Qualification:</strong> {doc.qualification}</p>
                  <p><strong>Experience:</strong> {doc.experience}</p>
                  <p><strong>Contact:</strong> {doc.contact}</p>
                  <p><strong>Email:</strong> {doc.email}</p>
                  <p><strong>Available Time:</strong> {doc.availableTime}</p> {/* ✅ NEW */}
                </div>
                <div className="card-footer bg-transparent text-center">
                  <button className="btn btn-outline-dark btn-sm">View Profile</button>
                </div>
              </div>
            </div>
          ))}

          {/* ❌ No doctors fallback */}
          {doctors.length === 0 && (
            <div className="col-12 text-center mt-5 animate__animated animate__fadeIn">
              <h4>No doctors found</h4>
            </div>
          )}
        </div>
      </div>

      {/* 🎨 Custom CSS */}
      <style>{`
        .doctor-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          background: linear-gradient(white, #f9f9f9);
        }
        .doctor-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 25px rgba(0,0,0,0.15);
        }
        .card-body p {
          margin-bottom: 0.5rem;
        }
        .btn-outline-dark {
          border-radius: 20px;
          padding: 5px 15px;
        }
      `}</style>
    
    </div>
  );
}

export default Doctor;
