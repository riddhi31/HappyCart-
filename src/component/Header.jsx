import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("isAuthenticated");
        navigate("/login");
    };

    return (
        <header className="home-header">
            <h2 className="home-title">My Application</h2>
            <button 
                onClick={handleLogout} 
                className="btn btn-danger"
                style={{ width: 'auto', padding: '8px 16px', margin: 0 }}>
                Logout
            </button>
        </header>
    );
};

export default Header;
