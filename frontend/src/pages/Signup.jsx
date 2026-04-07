import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Compass, UserPlus } from 'lucide-react';

const Signup = ({ onSwitch }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { signup, error, dbStatus } = useAuth();
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }
    setLoading(true);
    await signup(email, password);
    setLoading(false);
  };

  return (
    <div className="auth-container fade-in">
      <div className="auth-card">
        <div className="logo auth-logo">
          <Compass size={40} color="#3b82f6" />
          <div>In<span>Sync</span> News</div>
        </div>
        
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join us to personalize your daily news feed</p>
        
        {dbStatus === 'disconnected' && (
          <div className="db-offline-banner fade-in">
             ⚠️ Database Offline: Signup/Login is currently unavailable. 
             Please ensure your IP is whitelisted in MongoDB Atlas.
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Min. 6 characters" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              minLength={6}
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Confirm Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              required 
            />
          </div>
          
          {(error || localError) && (
            <div className="auth-error">{localError || error}</div>
          )}
          
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Creating Account...' : 'Get Started'}
          </button>
        </form>
        
        <div className="auth-footer">
          Already have an account? <button onClick={onSwitch}>Login instead</button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
