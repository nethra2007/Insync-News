import React from 'react';
import { Search, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const { logout } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm.trim());
  };

  return (
    <nav className="navbar">
      <form className="search-container" onSubmit={handleSubmit}>
        <Search size={20} color="#64748B" />
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search for news stories, topics or sources..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </form>

      <div className="nav-actions">
        <button className="logout-btn" onClick={logout} title="Sign Out">
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
