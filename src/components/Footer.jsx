import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer bg-dark text-light pt-4 pb-3 mt-5">
      <div className="container">
        <div className="row gy-4">

          {/* 🏥 About */}
          <div className="col-md-4">
            <h5 className="text-uppercase text-info fw-bold mb-2">Aster Hospital</h5>
            <p className="footer-text small">
              Aster Hospital is a trusted multi-specialty healthcare provider offering advanced facilities, expert doctors, and compassionate care.
              We specialize in diagnostics, surgery, and emergency treatment with modern tools and patient-first service.
            </p>
          </div>

          {/* 🔗 Quick Links */}
          <div className="col-md-2">
            <h6 className="text-uppercase text-info fw-bold mb-2">Quick Links</h6>
            <ul className="list-unstyled footer-text small">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/about" className="footer-link">About</Link></li>
              <li><Link to="/services" className="footer-link">Services</Link></li>
              <li><Link to="/contact" className="footer-link">Contact</Link></li>
            </ul>
          </div>

          {/* 💡 Departments (2-column inside one col) */}
          <div className="col-md-3">
            <h6 className="text-uppercase text-info fw-bold mb-2">Departments</h6>
            <div className="row">
              <div className="col-6">
                <ul className="list-unstyled footer-text small">
                  <li><Link to="/cardiology" className="footer-link">Cardiology</Link></li>
                  <li><Link to="/neurology" className="footer-link">Neurology</Link></li>
                  <li><Link to="/orthopedics" className="footer-link">Orthopedics</Link></li>
                  <li><Link to="/pediatrics" className="footer-link">Pediatrics</Link></li>
                  <li><Link to="/dermatology" className="footer-link">Dermatology</Link></li>
                  <li><Link to="/radiology" className="footer-link">Radiology</Link></li>
                </ul>
              </div>
              <div className="col-6">
                <ul className="list-unstyled footer-text small">
                  <li><Link to="/ent" className="footer-link">ENT</Link></li>
                  <li><Link to="/general" className="footer-link">General Medicine</Link></li>
                  <li><Link to="/psycharty" className="footer-link">Psychiatry</Link></li>
                  <li><Link to="/gastero" className="footer-link">Gastroenterology</Link></li>
                  <li><Link to="/gynecology" className="footer-link">Gynecology</Link></li>
                  <li><Link to="/oncology" className="footer-link">Oncology</Link></li>
                </ul>
              </div>
            </div>
          </div>

          {/* 📧 Contact */}
          <div className="col-md-3">
            <h6 className="text-uppercase text-info fw-bold mb-2">Contact</h6>
            <p className="footer-text small mb-1"><i className="fas fa-envelope me-2"></i> contact@aster.com</p>
            <p className="footer-text small mb-1"><i className="fas fa-phone me-2"></i> +91 98765 43210</p>
            <p className="footer-text small mb-1"><i className="fas fa-map-marker-alt me-2"></i> 123, Health Street, Chennai</p>
            <p className="footer-text small mb-2"><i className="fas fa-clock me-2"></i> Mon - Sat: 8 AM to 8 PM</p>
            <div className="input-group input-group-sm">
              <input type="email" className="form-control" placeholder="Your email" />
              <button className="btn btn-info text-white">Go</button>
            </div>
          </div>
        </div>

        <hr className="border-secondary my-3" />

        {/* Bottom row */}
        <div className="row align-items-center">
          <div className="col-md-6 small">
            &copy; {new Date().getFullYear()} Aster Hospital. All rights reserved.
          </div>
          <div className="col-md-6 text-end">
            <a href="#" className="footer-icon"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="footer-icon"><i className="fab fa-instagram"></i></a>
            <a href="#" className="footer-icon"><i className="fab fa-twitter"></i></a>
            <a href="#" className="footer-icon"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      {/* 🌟 Compact Custom Styles */}
      <style>{`
        .footer-link {
          color: #bbb;
          text-decoration: none;
          display: block;
          padding: 2px 0;
          transition: color 0.3s ease;
        }

        .footer-link:hover {
          color: #fff;
          text-decoration: underline;
        }

        .footer-icon {
          color: #bbb;
          margin-left: 12px;
          font-size: 1.2rem;
          transition: color 0.3s ease;
        }

        .footer-icon:hover {
          color: #0dcaf0;
        }

        .footer-text {
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .form-control::placeholder {
          font-size: 0.85rem;
        }
      `}</style>
    </footer>
  );
}

export default Footer;
