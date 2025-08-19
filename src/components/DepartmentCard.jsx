import React from "react";
import { Link } from 'react-router-dom';
import de from "../assets/de.png";
import car from "../assets/car.jpg";
import neu from "../assets/neu.jpg";
import or from "../assets/or.jpg";
import ge from "../assets/ge.png";
import en from "../assets/en.png";
import ra from "../assets/ra.png";
import gy from "../assets/gy.png";
import on from "../assets/on.png";
import ga from "../assets/ga.png";
import pshy from "../assets/pshy.jpg";
import child from "../assets/child.jpg";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function DepartmentCard() {
  const departments = [
    { name: "Cardiology", description: "Heart care with expert doctors", img: car },
    { name: "Neurology", description: "Brain and nervous system treatment", img: neu },
    { name: "Orthopedics", description: "Bone and joint recovery programs", img: or },
    { name: "Pediatrics", description: "Complete child care", img: child },
    { name: "Dermatology", description: "Skin and hair solutions", img: de },
    { name: "Radiology", description: "Modern scanning & imaging", img: ra },
    { name: "ENT", description: "Ear, nose, throat specialty care", img: en },
    { name: "General Medicine", description: "Primary health checkups", img: ge },
    { name: "Psychiatry", description: "Mental wellness & therapy", img: pshy },
    { name: "Gastroenterology", description: "Digestive system treatments", img: ga },
    { name: "Gynecology", description: "Women’s reproductive health and childbirth", img: gy },
    { name: "Oncology", description: "Diagnosis and treatment of cancer", img: on },
  ];

  return (
    <div className="container-fluid px-5 mt-5">
      <div className="row">
        {departments.map((dept, index) => (
          <div className="col-6 col-sm-4 col-md-3 col-lg-2 mb-4 fadeInUp" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="card h-100 shadow-sm border-0 rounded-4 hover-lift">
              <div className="img-hover-wrap">
                <img
                  src={dept.img}
                  className="card-img-top rounded-top-4"
                  alt={dept.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
              </div>
              <div className="card-body text-center p-2">
                <h6 className="card-title fw-bold">{dept.name}</h6>
                <p className="card-text small text-muted">{dept.description}</p>
              </div>
              <div className="card-footer bg-white border-0">
                <Link
                 to={
  dept.name === "Cardiology"
    ? "/cardiology"
    : dept.name === "Neurology"
    ? "/neurology"
    : dept.name === "Pediatrics"
    ? "/pediatrics"
    : dept.name === "Orthopedics"
    ? "/orthopedics"
    : dept.name === "Dermatology"
    ? "/dermatology"
    : dept.name === "Radiology"
    ? "/radiology"
    : dept.name === "Oncology"
    ? "/oncology"
    : dept.name === "ENT"
    ? "/ent"
    : dept.name === "General Medicine"
    ? "/general"
    : dept.name === "Gastroenterology"
    ? "/gastero"
    : dept.name === "Gynecology"
    ? "/gynecology"
    : dept.name === "Psychiatry"
    ? "/psycharty"
    : `/department/${dept.name.toLowerCase().replace(/\s/g, "")}`
}

                  className="btn btn-sm w-100 rounded-pill animated-button"
                >
                  View
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🔥 Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fadeInUp {
          animation: fadeInUp 0.6s ease both;
        }

        .img-hover-wrap img {
          transition: transform 0.4s ease;
        }

        .img-hover-wrap:hover img {
          transform: scale(1.05);
        }

        .hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .hover-lift:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        }

        .animated-button {
          background-color: teal;
          color: white;
          font-weight: bold;
          text-decoration: none;
          transition: background 0.4s ease, transform 0.3s ease;
        }

        .animated-button:hover {
          background-color: darkcyan;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
}

export default DepartmentCard;
