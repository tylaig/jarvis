import React, { useState } from 'react';
import { List, LayoutGrid } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProjectFiltersProps {
  viewMode: 'list' | 'grid';
  setViewMode: (mode: 'list' | 'grid') => void;
}

const filterOptions = ['Todos', 'Ativos', 'Em Pausa', 'Concluídos'];

const ProjectFilters: React.FC<ProjectFiltersProps> = ({ viewMode, setViewMode }) => {
  const [activeFilter, setActiveFilter] = useState('Todos');

  return (
    <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
      <div className="flex items-center space-x-2 bg-background-light p-1 rounded-lg border border-border-color">
        {filterOptions.map(option => (
          <button
            key={option}
            onClick={() => setActiveFilter(option)}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              activeFilter === option 
                ? 'bg-primary text-white' 
                : 'text-text-secondary hover:bg-background-dark'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex items-center space-x-2 bg-background-light p-1 rounded-lg border border-border-color">
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-primary text-white' : 'text-text-secondary'}`}>
          <List size={20} />
        </motion.button>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-secondary'}`}>
          <LayoutGrid size={20} />
        </motion.button>
      </div>
    </div>
  );
};

export default ProjectFilters;
