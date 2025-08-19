import React, { useRef, useState } from "react";
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import n1 from "../assets/n1.png";
import n2 from "../assets/n2.png";
import n3 from "../assets/n3.png";
import n4 from "../assets/n4.png";

function Gas() {
    const formRef = useRef(null);

    const scrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        date: '',
        doctor: '',
        message: '',
         department: "Gastroenterology",
    });

    const [errors, setErrors] = useState({});
    const [showModal, setShowModal] = useState(false);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = "Phone must be 10 digits";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email";
        if (!formData.date) newErrors.date = "Please choose a date";
        if (!formData.doctor) newErrors.doctor = "Please select a doctor";
        return newErrors;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/appointments', {
                ...formData,
                department: 'Gastroenterology'
            });

            toast.success("Appointment booked successfully and saved to database!");
            setShowModal(true);
        } catch (error) {
            console.error(error);
            toast.error("Failed to save appointment. Please try again.");
        }
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setFormData({
            name: '',
            phone: '',
            email: '',
            date: '',
            doctor: '',
            message: ''
        });
    };

    const styles = {
        topBanner: {
            background: "linear-gradient(500deg, teal, lightseagreen)",
            color: "white",
            textAlign: "center",
            padding: "60px 20px",
            marginBottom: "40px",
            animation: "bannerSlide 1s ease-out"
        },
        sectionHeading: {
            backgroundColor: "lightseagreen",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "30px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
            textAlign: "center",
            animation: "bannerSlide 1s ease-out"
        },
        serviceCard: {
            backgroundColor: "lightseagreen",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
            height: "100%",
            transition: "transform 0.3s ease",
            cursor: "pointer",
            animation: "bannerSlide 1s ease-out"
        },
        doctorCard: {
            backgroundColor: "#f0f8ff",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
            overflow: "hidden",
            height: "100%",
            transition: "transform 0.3s ease",
            animation: "bannerSlide 1s ease-out"
        },
        doctorImg: {
            width: "100%",
            height: "250px",
            objectFit: "cover"
        },
        buttonPrimary: {
            backgroundColor: "teal",
            color: "#fff",
            border: "none",
            padding: "6px 14px",
            borderRadius: "20px",
            marginRight: "10px"
        },
        buttonSuccess: {
            backgroundColor: "lightseagreen",
            color: "#fff",
            border: "none",
            padding: "6px 14px",
            borderRadius: "20px"
        },
        formCard: {
            backgroundColor: "#fefefe",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)"
        },
        submitBtn: {
            backgroundColor: "teal",
            color: "#fff",
            padding: "10px 30px",
            border: "none",
            borderRadius: "30px"
        },
        errorText: {
            color: "red",
            fontSize: "0.85rem"
        }
    };

    return (
        <div className="container-fluid p-0">
            <ToastContainer />

            <div style={styles.topBanner}>
                <h1 className="display-5 fw-bold">Gastroenterology Department</h1>
                <p className="lead">Expert care for your heart with top doctors and advanced facilities.</p>
            </div>

            <div className="container mb-5">
                <div style={styles.sectionHeading}>
                    <h3 style={{ color: 'white' }}>🩺 Services Offered</h3>
                </div>
                <div className="row text-center">
                    {["ECG (Electrocardiogram)", "Angioplasty", "Cardiac Catheterization", "Heart Bypass Surgery", "24/7 Emergency Care", "Heart Health Checkup"].map((service, index) => (
                        <div key={index} className="col-md-4 mb-3">
                            <div style={styles.serviceCard} className="hover-zoom">
                                <h5>{service}</h5>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="container mb-5">
                <div style={styles.sectionHeading}>
                    <h3 style={{ color: 'white' }}>👨‍⚕️ Our Gastroenterologist</h3>
                </div>
                <div className="row text-center">
                    {[{ name: "Dr. A. Kumar", role: "Senior Cardiologist (15+ yrs)", img: n2 }, { name: "Dr. N. Devi", role: "Cardiac Surgeon", img: n1 }, { name: "Dr. R. Siva", role: "Heart Failure Specialist", img: n4 }, { name: "Dr. M. Priya", role: "Interventional Cardiologist", img: n3 }].map((doc, index) => (
                        <div key={index} className="col-md-3 mb-4">
                            <div style={styles.doctorCard} className="hover-zoom">
                                <img src={doc.img} style={styles.doctorImg} alt={doc.name} />
                                <div className="p-3">
                                    <h5>{doc.name}</h5>
                                    <p>{doc.role}</p>
                                    <button style={styles.buttonPrimary}>View Profile</button>
                                    <button style={styles.buttonSuccess} type="button" onClick={scrollToForm}>Book Now</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="container mb-5" ref={formRef}>
                <div style={styles.sectionHeading}>
                    <h3 style={{ color: 'white' }}>📅 Book an Appointment</h3>
                </div>
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div style={styles.formCard}>
                            <form onSubmit={handleSubmit} noValidate>
                                <div className="mb-3">
                                    <label className="form-label">Full Name</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control" placeholder="Enter your name" />
                                    {errors.name && <div style={styles.errorText}>{errors.name}</div>}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Phone Number</label>
                                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-control" placeholder="Enter your phone number" />
                                    {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Email Address</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" placeholder="Enter your email" />
                                    {errors.email && <div style={styles.errorText}>{errors.email}</div>}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Preferred Date</label>
                                    <input type="date" name="date" value={formData.date} onChange={handleChange} className="form-control" />
                                    {errors.date && <div style={styles.errorText}>{errors.date}</div>}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Select Doctor</label>
                                    <select className="form-select" name="doctor" value={formData.doctor} onChange={handleChange}>
                                        <option value="">Select</option>
                                        <option>Dr. A. Kumar</option>
                                        <option>Dr. N. Devi</option>
                                        <option>Dr. R. Siva</option>
                                        <option>Dr. M. Priya</option>
                                    </select>
                                    {errors.doctor && <div style={styles.errorText}>{errors.doctor}</div>}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Symptoms / Message</label>
                                    <textarea className="form-control" name="message" value={formData.message} onChange={handleChange} rows="3" placeholder="Describe your health issue..."></textarea>
                                </div>
                                <div className="text-center">
                                    <button type="submit" style={styles.submitBtn}>Book Now</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {showModal && (
                <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Appointment Confirmed ✅</h5>
                                <button type="button" className="btn-close" onClick={handleCloseModal}></button>
                            </div>
                            <div className="modal-body">
                                <p><strong>Name:</strong> {formData.name}</p>
                                <p><strong>Phone:</strong> {formData.phone}</p>
                                <p><strong>Email:</strong> {formData.email}</p>
                                <p><strong>Date:</strong> {formData.date}</p>
                                <p><strong>Doctor:</strong> {formData.doctor}</p>
                                <p><strong>Symptoms:</strong> {formData.message || "Not provided"}</p>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-success" onClick={handleCloseModal}>Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .hover-zoom:hover {
                    transform: scale(1.05);
                }
                @keyframes bannerSlide {
                    0% {
                        opacity: 0;
                        transform: translateX(-100%);
                    }
                    100% {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
            `}</style>
        </div>
    );
}

export default Gas;
