import React from 'react';
import { Plus, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectsHeader: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
      <h1 className="text-3xl font-bold text-text-primary">Projetos</h1>
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
          <input
            type="text"
            placeholder="Buscar projeto..."
            className="bg-background-light border border-border-color rounded-lg pl-10 pr-4 py-2 w-64 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-cyan transition-all"
          />
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-primary hover:bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={20} />
          <span>Novo Projeto</span>
        </motion.button>
      </div>
    </div>
  );
};

export default ProjectsHeader;
