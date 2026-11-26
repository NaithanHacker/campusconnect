import React from 'react';
import { 
  LayoutGrid, 
  BookOpen, 
  Laptop, 
  Armchair, 
  Shirt, 
  PenTool, 
  Trophy, 
  Bike, 
  MoreHorizontal 
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

const iconMap = {
  LayoutGrid,
  BookOpen,
  Laptop,
  Armchair,
  Shirt,
  PenTool,
  Trophy,
  Bike,
  MoreHorizontal
};

export default function CategoryBar({ activeCategory, onSelectCategory }) {
  return (
    <div className="category-bar">
      {CATEGORIES.map(cat => {
        const IconComp = iconMap[cat.icon] || MoreHorizontal;
        const isActive = activeCategory === (cat.id === 'all' ? 'All' : cat.name);

        return (
          <button
            key={cat.id}
            className={`category-pill ${isActive ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat.id === 'all' ? 'All' : cat.name)}
          >
            <IconComp size={16} />
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}
