import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'animate.css';
import hos5 from "../assets/hos5.png"; // Your existing hospital image
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      {/* Top Banner */}
      <div
        className="text-white text-center d-flex flex-column justify-content-center align-items-center"
        style={{
          background: "linear-gradient(135deg, #008080, #20B2AA)",
          minHeight: "250px",
          borderRadius: "0 0 30px 30px",
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h1 className="fw-bold display-5 animate__animated animate__fadeInDown">
          About Aster Hospital
        </h1>
        <p className="fs-4 fst-italic animate__animated animate__fadeInUp animate__delay-1s">
          Your Health, Our Mission
        </p>
        <button className="btn btn-light mt-3 px-4 py-2 fw-semibold shadow-sm animate__animated animate__zoomIn animate__delay-2s">
          Explore Services
        </button>
      </div>

      {/* Main Content */}
      <div className="container mt-5">

        {/* Overview Section */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6 mb-3">
            <img
              src={hos5}
              alt="Our Hospital"
              className="img-fluid rounded-4 shadow-lg"
              style={{ border: "4px solid #20B2AA" }}
            />
          </div>
          <div className="col-md-6">
            <h3 className="fw-bold text-teal">Who We Are</h3>
            <p className="text-secondary">
              Aster Hospital is a multi-specialty institution providing
              affordable and high-quality care. With modern diagnostics,
              surgical excellence, and experienced doctors, we ensure
              compassionate service to every patient.
            </p>
            <p className="text-secondary">
              With 12+ departments and 50+ expert doctors, we’re available
              24/7 in a secure, patient-friendly environment.
            </p>
          </div>
        </div>

        {/* Mission and Vision */}
        <div className="row mb-5">
          <div className="col-md-6 mb-4">
            <div className="p-4 bg-white rounded-3 shadow-sm border-start border-5 border-success">
              <h4 className="text-teal">Our Mission</h4>
              <p className="text-muted">
                To deliver modern, compassionate healthcare with integrity,
                innovation, and excellence.
              </p>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="p-4 bg-white rounded-3 shadow-sm border-start border-5 border-success">
              <h4 className="text-teal">Our Vision</h4>
              <p className="text-muted">
                To be the most trusted healthcare provider by continuously
                improving our services and adopting latest technologies.
              </p>
            </div>
          </div>
        </div>

        {/* Departments */}
        <div className="mb-5">
          <h4 className="text-teal mb-3">Departments</h4>
          <div className="row text-secondary">
            {[
              "Cardiology", "Neurology", "Orthopedics", "Pediatrics",
              "Dermatology", "Radiology", "ENT", "General Medicine",
              "Psychiatry", "Gastroenterology", "Gynecology", "Oncology"
            ].map((dept, i) => (
              <div key={i} className="col-6 col-sm-4 col-md-3 mb-3">
                <div className="p-2 rounded bg-light border shadow-sm text-center text-dark fw-medium">
                  <i className="bi bi-hospital me-1 text-success"></i> {dept}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expert Doctors */}
        <div className="mb-5">
          <h4 className="text-teal mb-3">Our Expert Doctors</h4>
          <div className="row">
            {[
              { name: "Dr. Arjun Mehta", specialty: "Cardiologist" },
              { name: "Dr. Radhika Menon", specialty: "Neurologist" },
              { name: "Dr. Priya Nair", specialty: "Pediatrician" },
              { name: "Dr. Sanjay Kumar", specialty: "Orthopedic Surgeon" },
              { name: "Dr. Sneha Bhaskar", specialty: "Gastroenterologist" },
              { name: "Dr. Deepika Suresh", specialty: "Gynecologist" }
            ].map((doc, idx) => (
              <div className="col-md-4 mb-3" key={idx}>
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body">
                    <h5 className="card-title text-teal">{doc.name}</h5>
                    <p className="card-text text-secondary">{doc.specialty}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel - Hospital Images */}
        <div className="mb-5">
          <h4 className="text-teal mb-3">Hospital Environment</h4>
          <div id="hospitalCarousel" className="carousel slide shadow rounded" data-bs-ride="carousel">
            <div className="carousel-inner rounded">
              <div className="carousel-item active">
                <img src="/assets/hos4.png" className="d-block w-100" alt="Hospital 1" />
              </div>
              <div className="carousel-item">
                <img src="/images/hospital2.jpg" className="d-block w-100" alt="Hospital 2" />
              </div>
              <div className="carousel-item">
                <img src="/images/hospital3.jpg" className="d-block w-100" alt="Hospital 3" />
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#hospitalCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#hospitalCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="p-4 bg-white rounded shadow border-start border-4 border-success mb-5">
          <h5 className="text-teal">Contact Us</h5>
          <p><strong>Email:</strong> contact@aster.com</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Address:</strong> 123, Health Street, Chennai – 600001</p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;
