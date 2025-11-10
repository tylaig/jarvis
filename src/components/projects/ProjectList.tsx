import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../data/mockData';
import ProjectCard from './ProjectCard';
import { Project } from '../../types';

interface ProjectListProps {
  viewMode: 'list' | 'grid';
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const ProjectList: React.FC<ProjectListProps> = ({ viewMode }) => {
  const gridClass = viewMode === 'grid' 
    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
    : 'flex flex-col gap-4';

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={gridClass}
    >
      {projects.map((project: Project) => (
        <ProjectCard key={project.id} project={project} viewMode={viewMode} />
      ))}
    </motion.div>
  );
};

export default ProjectList;
