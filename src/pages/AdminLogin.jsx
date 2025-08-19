import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(() => {
            if (username === 'admin' && password === '1234') {
                navigate('/admindashboard');
            } else {
                alert('Invalid credentials');
            }
            setLoading(false);
        }, 1500);
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#353333ff', color: '#f5f5f5', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h1 style={{ color: 'lightseagreen', marginBottom: '40px', fontSize: '2.5rem' }}>ASTER Hospital Admin Portal</h1>

            <div className="shadow rounded" style={{ width: '400px', backgroundColor: '#141414ff', padding: '30px', color: '#f5f5f5' }}>
                <h3 className="text-center mb-4" style={{ color: 'teal',fontWeight:'bolder' }}>Admin Login</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Username"
                            className="form-control"
                            style={{
                                backgroundColor: '#333',
                                color: '#f5f5f5',
                                border: '1px solid #555',
                                padding: '12px'
                            }}
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="password"
                            placeholder="Password"
                            className="form-control"
                            style={{
                                backgroundColor: '#333',
                                color: '#f5f5f5',
                                border: '1px solid #555',
                                padding: '12px'
                            }}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn w-100"
                        style={{
                            backgroundColor: 'teal',
                            color: '#1e1e1e',
                            padding: '12px',
                            fontWeight: '1000'
                        }}
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="spinner-border spinner-border-sm text-light" role="status" aria-hidden="true"></span>
                        ) : (
                            'Login'
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AdminLogin;
