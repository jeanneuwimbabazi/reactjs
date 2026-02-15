import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Reset Password</h2>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="auth-form">
            <p style={{ marginBottom: '20px', color: '#94a3b8', fontSize: '14px' }}>
              Enter your email address and we'll send you a link to reset your password.
            </p>
            <label>
              Email
              <input 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                type="email" 
                placeholder="Enter your email"
                required
              />
            </label>
            <button type="submit" className="auth-btn">Send Reset Link</button>
          </form>
        ) : (
          <div className="auth-info">
            Password reset link has been sent to your email!
          </div>
        )}

        <div className="auth-links">
          <Link to="/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
