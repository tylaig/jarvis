import React from 'react';
import { motion } from 'framer-motion';
import { MoreVertical } from 'lucide-react';
import { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  viewMode: 'list' | 'grid';
}

const statusColors: { [key: string]: string } = {
  Ativo: 'bg-green-500',
  'Em Pausa': 'bg-yellow-500',
  Concluído: 'bg-blue-500',
  Atrasado: 'bg-red-500',
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, viewMode }) => {
  const cardContent = (
    <>
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <h3 className="font-bold text-lg text-text-primary">{project.name}</h3>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full mt-1 self-start ${statusColors[project.status]} text-white`}>
            {project.status}
          </span>
        </div>
        <button className="text-text-secondary hover:text-text-primary">
          <MoreVertical size={20} />
        </button>
      </div>
      <div className="my-4">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-text-secondary">Progresso</span>
          <span className="text-sm font-medium text-text-primary">{project.progress}%</span>
        </div>
        <div className="w-full bg-background-dark rounded-full h-2">
          <motion.div
            className="bg-accent-cyan h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${project.progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex items-center -space-x-2">
          {project.team.map((member, index) => (
            <img
              key={index}
              src={member.avatar}
              alt={member.name}
              title={member.name}
              className="w-8 h-8 rounded-full border-2 border-background-light"
            />
          ))}
        </div>
        <span className="text-sm text-text-secondary">Vencimento: {project.dueDate}</span>
      </div>
    </>
  );

  if (viewMode === 'list') {
    return (
      <motion.div
        variants={itemVariants}
        className="bg-background-light p-4 rounded-lg border border-border-color hover:border-accent-cyan transition-colors duration-300"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
          <div className="md:col-span-1">
            <h3 className="font-bold text-lg text-text-primary">{project.name}</h3>
          </div>
          <div className="md:col-span-1 flex items-center">
            <div className="flex items-center -space-x-2">
              {project.team.map((member, index) => (
                <img
                  key={index}
                  src={member.avatar}
                  alt={member.name}
                  title={member.name}
                  className="w-8 h-8 rounded-full border-2 border-background-light"
                />
              ))}
            </div>
          </div>
          <div className="md:col-span-1">
            <div className="w-full bg-background-dark rounded-full h-2">
              <motion.div
                className="bg-accent-cyan h-2 rounded-full"
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <span className="text-sm font-medium text-text-primary ml-2">{project.progress}%</span>
          </div>
          <div className="md:col-span-1 flex justify-between items-center">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[project.status]} text-white`}>
              {project.status}
            </span>
            <button className="text-text-secondary hover:text-text-primary">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={itemVariants}
      className="bg-background-light p-4 rounded-lg border border-border-color flex flex-col justify-between hover:shadow-cyan-glow hover:border-accent-cyan transition-all duration-300"
    >
      {cardContent}
    </motion.div>
  );
};

export default ProjectCard;
