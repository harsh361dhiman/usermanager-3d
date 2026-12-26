import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';

function AuthPage({ onLoginSuccess, showPopup, toast }) {
  const [isSignupMode, setIsSignupMode] = useState(false);
  const [authData, setAuthData] = useState({ username: '', password: '' });

  const API_BASE = 'http://localhost:8000/api/web';

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isSignupMode ? '/signup' : '/login';

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authData)
      });
      const result = await response.json();

      if (result.status) {
        showPopup(result.message, 'success');
        if (isSignupMode) {
          setIsSignupMode(false);
          setAuthData({ username: '', password: '' });
        } else {
          localStorage.setItem('userManagerAdmin', JSON.stringify(result.user));
          onLoginSuccess(result.user);
        }
      } else {
        showPopup(result.message, 'error');
      }
    } catch (error) {
      showPopup('Server se connect nahi ho paya!', 'error');
    }
  };

  // Google Login Success Handler
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await fetch(`${API_BASE}/google-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: credentialResponse.credential })
      });
      const result = await res.json();

      if (result.status) {
        showPopup(result.message, 'success');
        localStorage.setItem('userManagerAdmin', JSON.stringify(result.user));
        onLoginSuccess(result.user);
      } else {
        showPopup(result.message, 'error');
      }
    } catch (error) {
      showPopup('Google Login Server Error!', 'error');
    }
  };

  return (
    <div className="auth-wrapper">
      {toast.show && (
        <div className={`toast-3d ${toast.type === 'success' ? 'toast-success' : 'toast-error'}`}>
          <span>{toast.type === 'success' ? '✅' : '⚠️'}</span>
          <span>{toast.message}</span>
        </div>
      )}

      <div className="auth-card-3d">
        <h2>{isSignupMode ? '📝 Create Account' : '🔐 Admin Login'}</h2>
        <p className="auth-subtitle">
          {isSignupMode ? 'Naya account banane ke liye details bharein' : 'UserManager 3D Dashboard kholne ke liye login karein'}
        </p>

        <form onSubmit={handleAuthSubmit} className="form-grid">
          <input
            type="text"
            placeholder="Enter Username"
            value={authData.username}
            onChange={(e) => setAuthData({ ...authData, username: e.target.value })}
            required
            className="input-3d"
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={authData.password}
            onChange={(e) => setAuthData({ ...authData, password: e.target.value })}
            required
            className="input-3d"
          />
          <button type="submit" className="btn-3d btn-save" style={{ width: '100%' }}>
            {isSignupMode ? '🚀 Sign Up' : '🔓 Login'}
          </button>
        </form>

        {/* GOOGLE LOGIN DIVIDER & BUTTON */}
        <div style={{ margin: '18px 0', color: '#9ca3af', fontSize: '13px', fontWeight: '600' }}>
          ─── OR ───
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => showPopup('Google Sign-In Cancel ya Failed!', 'error')}
            shape="pill"
            size="large"
            text="continue_with"
          />
        </div>

        <p className="auth-switch-text">
          {isSignupMode ? 'Pehle se account hai?' : 'Naya account banana hai?'}
          <span
            className="auth-switch-link"
            onClick={() => {
              setIsSignupMode(!isSignupMode);
              setAuthData({ username: '', password: '' });
            }}
          >
            {isSignupMode ? 'Login karein' : 'Sign Up karein'}
          </span>
        </p>
      </div>
    </div>
  );
}

export default AuthPage;
