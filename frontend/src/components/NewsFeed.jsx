import React from 'react';
import NewsCard from './NewsCard';

const NewsFeed = ({ articles, loading, error, hasMore, onLoadMore, isLoadingMore }) => {
  if (loading && articles.length === 0) {
    return (
      <div className="loading-container fade-in">
        <div className="loading-spinner"></div>
        <p>Curating your personalized news...</p>
      </div>
    );
  }

  if (error && articles.length === 0) {
    return (
      <div className="error-container fade-in">
        <div style={{ color: '#ef4444', fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
        <p className="error-text">Failed to load news: {error}</p>
        <p style={{ color: 'var(--text-muted)' }}>Make sure the API backend is running or check your API key.</p>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="empty-container fade-in">
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📰</div>
        <p>No articles found. Try a different category or keyword.</p>
      </div>
    );
  }

  return (
    <>
      <div className="news-feed">
        {articles.map((article, index) => (
          // Use index if article URL is not unique
          <NewsCard key={`${article.url}-${index}`} article={article} />
        ))}
      </div>
      
      {hasMore && (
        <button 
          className="load-more-btn" 
          onClick={onLoadMore} 
          disabled={isLoadingMore}
        >
          {isLoadingMore ? 'Loading...' : 'Load More Results'}
        </button>
      )}
    </>
  );
};

export default NewsFeed;
