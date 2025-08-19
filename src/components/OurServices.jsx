import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const services = [
  {
    title: 'Accident & Trauma Care',
    description: 'Immediate care for injuries from accidents, available 24/7.',
    icon: 'bi-activity',
  },
  {
    title: 'Orthopedic Surgery',
    description: 'Advanced surgeries for bones, joints, and fractures.',
    icon: 'bi-bandaid',
  },
  {
    title: 'Physiotherapy',
    description: 'Rehabilitation programs for quick recovery.',
    icon: 'bi-heart-pulse',
  },
  {
    title: 'Emergency Care',
    description: 'Round-the-clock emergency services with expert care.',
    icon: 'bi-hospital',
  },
  {
    title: 'Well-equipped Systems',
    description: 'Modern medical equipment for accurate diagnostics and treatment.',
    icon: 'bi-cpu',
  },
  {
    title: 'Clean & Hygienic Environment',
    description: 'Strict hygiene and cleanliness standards maintained throughout.',
    icon: 'bi-droplet',
  },
  {
    title: 'Canteen Facility',
    description: 'Nutritious meals and refreshments available for patients and visitors.',
    icon: 'bi-cup-straw',
  },
  {
    title: 'Patient-Centric Care',
    description: 'Compassionate and personalized care for every patient.',
    icon: 'bi-person-heart',
  },
];

export default function OurServices() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 200);
  }, []);

  const cardStyle = {
    paddingTop: '60px',
    marginTop: '50px',
    borderRadius: '20px',
    border: '1px solid #e5e5e5',
    transition: 'all 0.4s ease',
    boxShadow: '0 0 0 rgba(0, 0, 0, 0)',
    position: 'relative',
    backgroundColor: '#a1ddddff',
  };

  const cardHoverStyle = {
    transform: 'translateY(-10px) scale(1.03)',
    boxShadow: '0 12px 24px rgba(0,0,0,0.12)',
    border: '1px solid #dcdcdc',
  };

  const iconCircleStyle = {
    width: '100px',
    height: '100px',
    border: '5px solid white',
    borderRadius: '50%',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    position: 'absolute',
    top: '-50px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#21a7a7ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '2rem',
    transition: 'all 0.4s ease',
  };

  const cardTitleStyle = {
    color: 'black',
    fontWeight: '700',
    marginTop: '20px',
  };

  const cardDescStyle = {
    color: '#555',
    fontSize: '0.9rem',
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-3" style={{ color: 'teal', fontWeight: 'bold' }}>Our Services</h2>
      <p className="text-center text-muted mb-4">Specialized healthcare services with care and expertise.</p>

      <div className={`row g-4 justify-content-center ${animate ? 'fade-slide-in' : ''}`}>
        {services.map((service, index) => (
          <div key={index} className="col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center">
            <div
              className="card text-center"
              style={{
                width: '18rem',
                ...cardStyle,
              }}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
            >
              <div style={iconCircleStyle} className="icon-circle">
                <i className={`bi ${service.icon}`}></i>
              </div>

              <div className="card-body">
                <h5 className="card-title" style={cardTitleStyle}>{service.title}</h5>
                <p className="card-text" style={cardDescStyle}>{service.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .fade-slide-in {
          animation: fadeSlide 1s ease;
        }
        @keyframes fadeSlide {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}