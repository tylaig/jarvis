import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectsHeader from '../components/projects/ProjectsHeader';
import ProjectFilters from '../components/projects/ProjectFilters';
import ProjectList from '../components/projects/ProjectList';

const Projects: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <ProjectsHeader />
      <ProjectFilters viewMode={viewMode} setViewMode={setViewMode} />
      <ProjectList viewMode={viewMode} />
    </motion.div>
  );
};

export default Projects;
