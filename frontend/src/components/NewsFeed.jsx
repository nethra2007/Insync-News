import React, { useEffect, useRef } from 'react';
import NewsCard from './NewsCard';
import { TrendingUp } from 'lucide-react';

const SkeletonLoader = () => (
  <div className="news-feed">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div key={i} className="skeleton-card">
        <div className="skeleton skeleton-img"></div>
        <div className="skeleton skeleton-text" style={{ width: '80%' }}></div>
        <div className="skeleton skeleton-text" style={{ width: '60%' }}></div>
        <div className="skeleton skeleton-text" style={{ width: '40%', marginTop: 'auto', marginBottom: '2.25rem' }}></div>
      </div>
    ))}
  </div>
);

const NewsFeed = ({ articles, loading, error, hasMore, onLoadMore, isLoadingMore, activeCategory }) => {
  const loaderRef = useRef(null);

  useEffect(() => {
    if (!hasMore || isLoadingMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [hasMore, isLoadingMore, loading, onLoadMore]);

  if (loading && articles.length === 0) {
    return <SkeletonLoader />;
  }

  if (error && articles.length === 0) {
    return (
      <div className="error-container fade-in" style={{ padding: '6rem', backgroundColor: 'white', borderRadius: '32px', border: '1px solid var(--border)', textAlign: 'center' }}>
        <div style={{ color: '#EF4444', fontSize: '4rem', marginBottom: '2rem' }}>⚠️</div>
        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: '800' }}>Synchronization Failed</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto 2.5rem auto' }}>
          We were unable to connect to the newsroom servers. This could be due to a network interruption.
        </p>
        <button 
          onClick={() => window.location.reload()}
          style={{ padding: '1.1rem 3rem', backgroundColor: 'var(--accent)', color: 'white', border: 'none', borderRadius: '14px', fontWeight: '800', cursor: 'pointer' }}
        >
          Reconnect Now
        </button>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="empty-container fade-in" style={{ padding: '8rem 2rem', textAlign: 'center', backgroundColor: 'white', borderRadius: '32px', border: '1px solid var(--border)' }}>
        <div style={{ fontSize: '5rem', marginBottom: '2.5rem' }}>🌍</div>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: '800', color: 'var(--text-main)' }}>No Recent Stories</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Our editors haven't found any new stories in the <strong>{activeCategory}</strong> topic for today. Please try exploring another category.
        </p>
      </div>
    );
  }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
         <TrendingUp size={24} color="var(--accent)" />
         <h2 style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.03em' }}>
           Latest in {activeCategory}
         </h2>
      </div>

      <div className="news-feed">
        {articles.map((article, index) => (
          <NewsCard key={`${article.url}-${index}`} article={article} />
        ))}
      </div>
      
      {/* Intersection Observer Target */}
      <div ref={loaderRef} className="scroll-loader">
        {isLoadingMore && <div className="loading-spinner"></div>}
      </div>

      {!hasMore && articles.length > 0 && (
        <div style={{ textAlign: 'center', padding: '8rem 0', borderTop: '2px solid #F1F5F9', marginTop: '6rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '2rem' }}>🎯</div>
          <p style={{ color: 'var(--text-main)', fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.02em' }}>
            You've Reached the End
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '0.75rem' }}>
            There are no more stories to display for this topic.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ marginTop: '3.5rem', background: 'var(--text-main)', color: 'white', border: 'none', padding: '1.1rem 3.5rem', borderRadius: '16px', fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            Back to Top
          </button>
        </div>
      )}
    </>
  );
};

export default NewsFeed;
