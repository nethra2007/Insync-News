import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Compass, LogIn } from 'lucide-react';

const Login = ({ onSwitch }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, error, dbStatus, loginGuest } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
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
        
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Log in to access your personalized news feed</p>
        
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
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          
          {error && <div className="auth-error">{error}</div>}
          
          <button type="submit" className="auth-btn" disabled={loading || dbStatus === 'disconnected'}>
            {loading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>
        
        <div className="auth-footer">
          Don't have an account? <button onClick={onSwitch}>Create New Account</button>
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

export default Login;
