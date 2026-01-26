import React from 'react';
import { FaInstagram, FaTwitter, FaLinkedin, FaGoogle } from 'react-icons/fa';
import './Style/LoginNavbar.css';

const LoginNavbar = () => {
  return (
    <div className="LoginNavbar-container">
      <div className="glass-navbar">
        <div className="nav-icon"><FaInstagram /></div>
        <div className="nav-icon"><FaTwitter /></div>
        <div className="nav-icon"><FaLinkedin /></div>
        <div className="nav-icon"><FaGoogle /></div>
      </div>
    </div>
  );
};

export default LoginNavbar;
