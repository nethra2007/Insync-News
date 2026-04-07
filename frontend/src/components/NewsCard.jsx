import React, { useState } from 'react';
import { ShieldAlert, Image as ImageIcon, ExternalLink } from 'lucide-react';

const NewsCard = ({ article }) => {
  const { title, description, urlToImage, url, source, publishedAt } = article;
  const [imgError, setImgError] = useState(false);
  
  // Format date
  const date = new Date(publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const handleImageError = () => {
    setImgError(true);
  };

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="news-card fade-in">
      <div className="news-card-img-container">
        {/* Privacy Warning for external links */}
        <div className="privacy-badge">
          <ShieldAlert size={12} />
          <span>External Source</span>
        </div>

        {urlToImage && !imgError ? (
          <img 
            src={`/api/news/proxy-image?url=${encodeURIComponent(urlToImage)}`} 
            alt={title} 
            className="news-card-img" 
            onError={handleImageError}
            loading="lazy" 
          />
        ) : (
          <div className="placeholder-img">
            <ImageIcon size={32} />
            <span>Image Unavailable</span>
          </div>
        )}
      </div>
      <div className="news-card-content">
        <h3 className="news-card-title">{title}</h3>
        <p className="news-card-desc">{description || 'Click to read more about this story on the source website...'}</p>
        <div className="news-card-meta">
          <span className="news-source">
            {source?.name || 'Unknown Source'}
            <ExternalLink size={10} style={{ marginLeft: '4px' }} />
          </span>
          <span>{date}</span>
        </div>
      </div>
    </a>
  );
};

export default NewsCard;
