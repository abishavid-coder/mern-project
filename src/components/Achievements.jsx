import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Achievements() {
  const achievements = [
    { icon: '🏅', title: 'ISO 9001:2015 Certified' },
    { icon: '🏥', title: 'NABH Accredited Hospital' },
    { icon: '🎉', title: '10,000+ Successful Surgeries' },
    { icon: '🤝', title: 'Govt. Health Schemes Partner' },
    { icon: '🩺', title: '35+ Years of Excellence' },
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4" style={{ color: 'teal', fontWeight: 'bold' }}>
        Achievements & Certifications
      </h2>

      <div className="row g-4 justify-content-center">
        {achievements.map((item, index) => (
          <div key={index} className="col-md-4 col-lg-3">
            <div
              className="card text-center h-100"
              style={{
                padding: '30px 20px',
                borderRadius: '15px',
                border: '1px solid #e0e0e0',
                boxShadow: '0 3px 10px rgba(0,0,0,0.06)',
                transition: '0.3s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div
                className="rounded-circle mx-auto d-flex align-items-center justify-content-center mb-3"
                style={{
                  width: '70px',
                  height: '70px',
                  backgroundColor: 'teal',
                  color: 'white',
                  fontSize: '1.8rem',
                }}
              >
                {item.icon}
              </div>
              <h5 style={{ color: '#333' }}>{item.title}</h5>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
