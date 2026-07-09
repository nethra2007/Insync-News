import React, { useState, useEffect } from 'react';
import api from './services/api';
import Navbar from './components/Navbar';
import CategoryFilter from './components/CategoryFilter';
import NewsFeed from './components/NewsFeed';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { AuthProvider, useAuth } from './context/AuthContext';

function NewsApp() {
  const { user, loading: authLoading } = useAuth();
  const [isLoginView, setIsLoginView] = useState(true);

  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(''); // Initially empty, will set to first category
  const [keyword, setKeyword] = useState('');
  
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get('/api/news/categories');
        if (response.data && response.data.categories) {
          const filteredCategories = response.data.categories.filter(c => c !== 'all');
          setCategories(filteredCategories);
          if (filteredCategories.length > 0) {
            setActiveCategory(filteredCategories[0]);
          }
        }
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch news when category, keyword, or page changes
  useEffect(() => {
    if (!user || !activeCategory) return;

    const fetchNews = async () => {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);

      try {
        const params = { page };
        if (keyword) {
          params.keyword = keyword;
        } else {
          params.category = activeCategory;
        }

        const response = await api.get('/api/news', { params });
        const newArticles = response.data.articles || [];
        
        const validNewArticles = newArticles.filter(a => a.title && a.title !== '[Removed]');

        if (page === 1) {
          setArticles(validNewArticles);
        } else {
          setArticles(prev => {
            const existingUrls = new Set(prev.map(a => a.url));
            const filtered = validNewArticles.filter(a => !existingUrls.has(a.url));
            return [...prev, ...filtered];
          });
        }

        setHasMore(newArticles.length >= 10);
      } catch (err) {
        console.error('Error fetching news:', err);
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    };

    fetchNews();
  }, [user, activeCategory, keyword, page]);

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    setKeyword('');
    setPage(1);
    setArticles([]);
  };

  const handleSearch = (searchKeyword) => {
    setKeyword(searchKeyword);
    setPage(1);
    setArticles([]);
  };

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  if (authLoading) {
    return (
      <div className="loading-container" style={{ height: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '2rem', color: 'var(--text-muted)', fontWeight: '700', fontSize: '1.1rem' }}>Initializing Newsroom...</p>
      </div>
    );
  }

  if (!user) {
    return isLoginView ? (
      <Login onSwitch={() => setIsLoginView(false)} />
    ) : (
      <Signup onSwitch={() => setIsLoginView(true)} />
    );
  }

  return (
    <div className="app">
      {/* Sidebar Section */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <a href="/" className="sidebar-logo" onClick={(e) => { e.preventDefault(); handleSelectCategory(categories[0]); }}>
            <div style={{ backgroundColor: 'var(--accent)', padding: '8px', borderRadius: '12px', display: 'flex', boxShadow: '0 8px 16px rgba(37, 99, 235, 0.2)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>
            </div>
            <div>In<span>Sync</span></div>
          </a>
        </div>
        
        <div className="sidebar-nav">
          <div className="nav-section-label">Browse Topics</div>
          {categories.length > 0 && (
            <CategoryFilter 
              categories={categories} 
              activeCategory={activeCategory} 
              onSelectCategory={handleSelectCategory} 
            />
          )}
        </div>

        <div style={{ padding: '2.5rem 2rem', borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'rgba(0,0,0,0.1)' }}>
          <div className="nav-section-label">Editor Profile</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
             <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: '800', color: 'white', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)' }}>
               {user.email[0].toUpperCase()}
             </div>
             <div style={{ overflow: 'hidden' }}>
               <div style={{ fontSize: '1rem', fontWeight: '800', color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                 {user.email.split('@')[0]}
               </div>
               <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '600' }}>Senior Editor</div>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="main-content-wrapper">
        <Navbar onSearch={handleSearch} />
        
        <main className="main-content">
          <header className="section-header fade-in">
            <h1 className="section-title">
              {keyword ? `Search: ${keyword}` : activeCategory}
            </h1>
            <p className="section-subtitle">
              {keyword ? `Found relevant stories matching your search criteria` : `Latest headlines and deep-dives in ${activeCategory}`}
            </p>
          </header>
          
          <NewsFeed 
            articles={articles} 
            loading={loading} 
            error={error} 
            hasMore={hasMore} 
            onLoadMore={handleLoadMore}
            isLoadingMore={loadingMore}
            activeCategory={activeCategory}
          />
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <NewsApp />
    </AuthProvider>
  );
}

export default App;

