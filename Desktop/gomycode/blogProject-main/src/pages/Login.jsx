import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import * as jwt_decode from 'jwt-decode';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css'; // reuse your color scheme

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleGoogleSuccess = (credentialResponse) => {
    const user = jwt_decode(credentialResponse.credential);
    console.log('Google user info:', user);
    navigate('/home'); // redirect after login
  };

  const handleGoogleError = () => {
    console.log('Google login failed');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
    // handle standard login here
    navigate('/home');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Login to continue your journey</p>
        <form onSubmit={handleSubmit}>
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
          <button type="submit" className="auth-btn">Login</button>
        </form>
        
        <div className="auth-divider">Or continue with</div>
        
        <div className="google-auth">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />
        </div>

        <div className="auth-links">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
