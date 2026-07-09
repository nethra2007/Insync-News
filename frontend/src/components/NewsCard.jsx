import React, { useState } from 'react';
import { ShieldAlert, Image as ImageIcon, ExternalLink } from 'lucide-react';

const NewsCard = ({ article }) => {
  const { title, description, urlToImage, url, source, publishedAt } = article;
  const [imgError, setImgError] = useState(false);
  
  const date = new Date(publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="news-card fade-in">
      <div className="news-card-img-container">
        {urlToImage && !imgError ? (
          <img 
            src={`/api/news/proxy-image?url=${encodeURIComponent(urlToImage)}`} 
            alt={title} 
            className="news-card-img" 
            onError={() => setImgError(true)}
            loading="lazy" 
          />
        ) : (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9', color: '#94A3B8' }}>
            <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: 'white', marginBottom: '10px', boxShadow: 'var(--shadow-sm)' }}>
              <ImageIcon size={32} strokeWidth={1.5} />
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Source Preview Unavailable</span>
          </div>
        )}
      </div>
      
      <div className="news-card-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <span className="news-source">
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></span>
            {source?.name?.split('.')[0] || 'Exclusive'}
          </span>
        </div>

        <h3 className="news-card-title">{title}</h3>
        <p className="news-card-desc">
          {description || 'Full coverage of this development is available at the source. Click to read the detailed report and expert analysis.'}
        </p>
        
        <div className="news-card-meta">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '700', color: 'var(--text-main)' }}>
            <ExternalLink size={14} />
            <span>Read Report</span>
          </div>
          <span style={{ fontWeight: '600', color: '#94A3B8' }}>{date}</span>
        </div>
      </div>
    </a>
  );
};

export default NewsCard;
