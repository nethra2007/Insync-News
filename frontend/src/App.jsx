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
  const [activeCategory, setActiveCategory] = useState('');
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
          setCategories(response.data.categories);
        }
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
    };
    fetchCategories();
  }, []);

  // Update category based on user preference when user logs in
  useEffect(() => {
    if (user && user.preferences && user.preferences.length > 0) {
      setActiveCategory(user.preferences[0]);
    } else if (categories.length > 0) {
      setActiveCategory(categories[0]);
    }
  }, [user, categories]);

  // Fetch news when category, keyword, or page changes
  useEffect(() => {
    if (!user) return;
    if (!activeCategory && !keyword) return;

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
        } else if (activeCategory) {
          params.category = activeCategory;
        }

        const response = await api.get('/api/news', { params });
        const newArticles = response.data.articles || [];
        
        const validNewArticles = newArticles.filter(a => a.title !== '[Removed]');

        if (page === 1) {
          setArticles(validNewArticles);
        } else {
          setArticles(prev => [...prev, ...validNewArticles]);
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
  };

  const handleSearch = (searchKeyword) => {
    setKeyword(searchKeyword);
    if (searchKeyword) {
      setActiveCategory('');
    } else if (user?.preferences?.length > 0) {
      setActiveCategory(user.preferences[0]);
    }
    setPage(1);
  };

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  if (authLoading) {
    return (
      <div className="loading-container" style={{ height: '100vh' }}>
        <div className="loading-spinner"></div>
        <p>Syncing your experience...</p>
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
      <Navbar onSearch={handleSearch} />
      
      {!keyword && categories.length > 0 && (
        <CategoryFilter 
          categories={categories} 
          activeCategory={activeCategory} 
          onSelectCategory={handleSelectCategory} 
        />
      )}

      <main className="main-content">
        <h1 className="section-title fade-in">
          {keyword ? `Search Results for "${keyword}"` : `${activeCategory} News`}
        </h1>
        
        {/* Safety Disclaimer */}
        <p className="safety-note fade-in">
          ⚠️ Some external news links may not open due to source security issues.
        </p>
        
        <NewsFeed 
          articles={articles} 
          loading={loading} 
          error={error} 
          hasMore={hasMore} 
          onLoadMore={handleLoadMore}
          isLoadingMore={loadingMore}
        />
      </main>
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
