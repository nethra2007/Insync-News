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
        <div className="logo auth-logo">
          <Compass size={40} color="#3b82f6" />
          <div>In<span>Sync</span> News</div>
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
          <div className="demo-mode-bypass fade-in">
            <button 
              className="demo-btn" 
              onClick={loginGuest}
              style={{ marginTop: '1rem', width: '100%', opacity: 0.8, backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '0.75rem', borderRadius: '8px', cursor: 'pointer' }}
            >
              Skip to Demo Mode (Browse Only)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
