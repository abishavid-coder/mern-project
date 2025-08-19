// ✅ Navbar.jsx (complete with working Doctor route)
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const styles = {
    navbar: {
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
      padding: '14px 30px',
      position: 'sticky',
      top: 0,
      zIndex: 999,
      transition: 'all 0.3s ease',
    },
    brand: {
      fontFamily: "'Poppins', sans-serif",
      fontWeight: '700',
      fontSize: '26px',
      color: '#00796b',
      letterSpacing: '1px',
    },
    navLink: {
      fontSize: '16px',
      fontWeight: '500',
      color: '#333',
      marginRight: '20px',
      fontFamily: "'Poppins', sans-serif",
      position: 'relative',
      textDecoration: 'none',
      opacity: 0.6,
    },
    activeLink: {
      color: '#00796b',
      opacity: 1,
    },
  };

  const departments = [
    "Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Dermatology",
    "Radiology", "ENT", "General Medicine", "Psychiatry", "Gastroenterology",
    "Gyenocology", "Oncology"
  ];

  const isDepartmentPage = currentPath.includes('/department') || [
    "/cardiology", "/neurology", "/orthopedics", "/pediatrics"
  ].some(path => currentPath.startsWith(path));

  const getDepartmentRoute = (dept) => {
    switch (dept) {
      case "Cardiology":
        return "/cardiology";
      case "Neurology":
        return "/neurology";
      case "Orthopedics":
        return "/orthopedics";
      case "Pediatrics":
        return "/pediatrics";
      default:
        return `/department/${dept.toLowerCase().replace(/\s/g, "")}`;
    }
  };

  return (
    <div>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700&display=swap" rel="stylesheet" />

      <nav className="navbar navbar-expand-lg" style={styles.navbar}>
        <div className="container-fluid">
          <Link to="/" className="navbar-brand" style={styles.brand}>ASTER Hospital</Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {[ // 🟢 This includes Doctors link already!
                { name: 'Home', path: '/' },
                { name: 'Doctors', path: '/doctors' },
              
                { name: 'Contact', path: '/contact' },
                { name: 'About', path: '/about' },
                { name: 'Admin', path: '/adminlogin' },
              ].map((item, index) => (
                <li className="nav-item" key={index}>
                  <Link
                    to={item.path}
                    className="nav-link"
                    style={{
                      ...styles.navLink,
                      ...(currentPath === item.path ? styles.activeLink : {})
                    }}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

              {/* Departments Dropdown */}
              <li className="nav-item dropdown">
                <span
                  className="nav-link dropdown-toggle"
                  role="button"
                  aria-expanded="false"
                  style={{
                    ...styles.navLink,
                    ...(isDepartmentPage ? styles.activeLink : {}),
                    cursor: 'pointer'
                  }}
                >
                  Departments & Appointments
                </span>
                <ul className="dropdown-menu">
                  {departments.map((dept, i) => (
                    <li key={i}>
                      <Link className="dropdown-item" to={getDepartmentRoute(dept)}>
                        {dept}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="collapse navbar-collapse justify-content-end">
              <div className="d-flex align-items-center gap-4">
                <a href="#" className="text-dark fs-4"><i className="bi bi-instagram"></i></a>
                <a href="#" className="text-dark fs-4"><i className="bi bi-whatsapp"></i></a>
                <a href="#" className="text-dark fs-4"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-dark fs-4"><i className="bi bi-envelope-fill"></i></a>
                <a href="#" className="text-dark fs-4"><i className="bi bi-telephone-fill"></i></a>
                <a href="#" className="text-dark fs-4"><i className="bi bi-twitter-x"></i></a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Extra Styling */}
      <style>{`
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background-color: #00796b;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link:hover {
          color: #00796b;
        }
        .dropdown:hover .dropdown-menu {
          display: block;
          margin-top: 0;
          animation: fadeIn 0.3s ease-in-out;
        }
        .dropdown-menu {
          border-radius: 10px;
          padding: 10px;
          min-width: 240px;
          max-height: 300px;
          overflow-y: auto;
          background-color: #ffffff;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          display: none;
        }
        .dropdown-item {
          font-family: 'Poppins', sans-serif;
          font-size: 15px;
          padding: 10px 16px;
          margin: 4px 0;
          border-radius: 8px;
          color: #333;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .dropdown-item:hover {
          background-color: #e0f2f1;
          color: #00796b;
        }
        .dropdown-menu::-webkit-scrollbar {
          width: 6px;
        }
        .dropdown-menu::-webkit-scrollbar-thumb {
          background-color: #ccc;
          border-radius: 4px;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        a i {
          transition: 0.3s ease;
        }
        a:hover i {
          color: #0077b6;
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
}

export default Navbar;
