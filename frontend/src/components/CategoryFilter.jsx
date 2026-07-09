import React from 'react';
import { Cpu, Trophy, Briefcase, HeartPulse, Microscope, Clapperboard, Globe } from 'lucide-react';

const CategoryFilter = ({ categories, activeCategory, onSelectCategory }) => {
  const getIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'technology': return <Cpu size={18} />;
      case 'sports': return <Trophy size={18} />;
      case 'business': return <Briefcase size={18} />;
      case 'health': return <HeartPulse size={18} />;
      case 'science': return <Microscope size={18} />;
      case 'entertainment': return <Clapperboard size={18} />;
      default: return <Globe size={18} />;
    }
  };

  // Filter out 'all' if it exists in the list to avoid Home feed confusion
  const displayCategories = categories.filter(c => c !== 'all');

  return (
    <div className="category-filter">
      {displayCategories.map((category) => (
        <button
          key={category}
          className={`category-btn ${activeCategory === category ? 'active' : ''}`}
          onClick={() => onSelectCategory(category)}
        >
          <span style={{ marginRight: '12px', display: 'flex', alignItems: 'center' }}>
            {getIcon(category)}
          </span>
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
