import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import * as jwt_decode from 'jwt-decode';
import axios from 'axios'

import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleGoogleSuccess = (credentialResponse) => {
    const user = jwt_decode(credentialResponse.credential);
    console.log('Google user info:', user);
    navigate('/home'); // redirect after signup
  };

  const handleGoogleError = () => {
    console.log('Google signup failed');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, password });

    axios.post('http://localhost:3001/signup', {name, email, password}).then(result => console.log(result)).catch(err => console.log(err))
    // handle standard signup here
    navigate('/home');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join the SUNRISE community today</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="auth-btn">Sign Up</button>
        </form>
        
        <div className="auth-divider">Or sign up with</div>
        
        <div className="google-auth">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />
        </div>

        <div className="auth-links">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}
