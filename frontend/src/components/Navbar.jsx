import React, { useState } from 'react';
import { Search, Compass, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { user, logout } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  return (
    <nav className="navbar">
      <div className="logo" style={{ cursor: 'pointer' }} onClick={() => onSearch('')}>
        <Compass size={28} color="#3b82f6" />
        <div>In<span>Sync</span> News</div>
      </div>
      
      <form className="search-container" onSubmit={handleSubmit}>
        <Search size={18} color="#94a3b8" />
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search for news, topics..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </form>

      <div className="nav-actions">
        {user && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <User size={16} />
              <span>{user.email.split('@')[0]}</span>
            </div>
            <button className="logout-btn" onClick={logout}>
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
