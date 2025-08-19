import React from 'react';
import a1 from "../assets/a1.jpg";
import hos5 from "../assets/hos5.png";
import hos4 from "../assets/hos4.png";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function HomeSection() {
  const imageStyle = {
    maxHeight: '420px',
    width: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    animation: 'kenZoom 15s ease-in-out infinite alternate',
    borderRadius: '10px'
  };

  const carouselItemStyle = {
    backgroundColor: '#258080ff',
    padding: '20px',
    borderRadius: '10px',
    overflow: 'hidden',
    animation: 'fadeSlide 0.8s ease-out'
  };

  const cardStyle = {
    backgroundColor: 'LightSeaGreen',
    color: 'white',
    padding: '16px',
    borderRadius: '12px',
    transition: 'transform 0.3s ease',
  };

  return (
    <div className="container-fluid p-3">
      <div className="row">

        {/* ✅ Left - Carousel */}
        <div className="col-md-8">
          <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-indicators">
              <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active"></button>
              <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"></button>
              <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"></button>
            </div>

            <div className="carousel-inner">

              {/* Slide 1 */}
              <div className="carousel-item active" style={carouselItemStyle}>
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <img src={a1} className="img-fluid" alt="Emergency" style={imageStyle} />
                  </div>
                  <div className="col-md-6 text-white">
                    <h3 className="fw-bold">24/7 Emergency Services</h3>
                    <p>Always ready to help, anytime – any day. Equipped with the latest tools and trained staff.</p>
                    <button className="btn btn-outline-light btn-sm">Contact Now</button>
                  </div>
                </div>
              </div>

              {/* Slide 2 */}
              <div className="carousel-item" style={carouselItemStyle}>
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <img src={hos5} className="img-fluid" alt="Doctors" style={imageStyle} />
                  </div>
                  <div className="col-md-6 text-white">
                    <h3 className="fw-bold">Expert Doctors</h3>
                    <p>World-class doctors, compassionate nurses, and advanced technologies — your health is our priority.</p>
                    <button className="btn btn-outline-light btn-sm">Meet Our Team</button>
                  </div>
                </div>
              </div>

              {/* Slide 3 */}
              <div className="carousel-item" style={carouselItemStyle}>
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <img src={hos4} className="img-fluid" alt="Facilities" style={imageStyle} />
                  </div>
                  <div className="col-md-6 text-white">
                    <h3 className="fw-bold">Modern Facilities</h3>
                    <p>State-of-the-art diagnostics and treatments for efficient, precise, and pain-free care.</p>
                    <button className="btn btn-outline-light btn-sm">Explore More</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>

        {/* ✅ Right Side Cards */}
        <div className="col-md-4 d-flex flex-column justify-content-between gap-3">
          {[
            { title: "👨‍⚕️ Specialist Booking", text: "Book appointments with top specialists.", btn: "Book Now" },
            { title: "💡 Health Tips", text: "Simple advice for your everyday health.", btn: "Get Tips" },
            { title: "💳 Insurance Helpdesk", text: "We assist with claims and coverage info.", btn: "Know More" }
          ].map((card, idx) => (
            <div key={idx} className="hover-card" style={cardStyle}>
              <h5>{card.title}</h5>
              <p>{card.text}</p>
              <button className="btn btn-light btn-sm">{card.btn}</button>
            </div>
          ))}
        </div>
      </div>

      {/* ✨ Animation CSS */}
      <style>{`
        @keyframes kenZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }

        @keyframes fadeSlide {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .hover-card:hover {
          transform: scale(1.03);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
}

export default HomeSection;
