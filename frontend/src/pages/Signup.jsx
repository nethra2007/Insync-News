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
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: '#1E3A5F', padding: '12px', borderRadius: '16px', display: 'flex' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m16 12-4-4-4 4M12 16V8"/></svg>
          </div>
        </div>
        
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join us to personalize your daily news feed</p>
        
        {dbStatus === 'disconnected' && (
          <div className="db-offline-banner fade-in" style={{ backgroundColor: 'rgba(239, 68, 68, 0.05)', color: '#ef4444', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.2)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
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
          Already have an account? <button onClick={onSwitch}>Log In</button>
        </div>

        {dbStatus === 'disconnected' && (
          <div className="demo-mode-bypass fade-in" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #E2E8F0' }}>
            <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1rem' }}>Want to explore without an account?</p>
            <button 
              className="demo-btn" 
              onClick={loginGuest}
              style={{ width: '100%', backgroundColor: '#F8FAFC', color: '#1E3A5F', border: '1px solid #E2E8F0', padding: '0.85rem', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s' }}
            >
              Continue as Guest
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Signup;
