import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Search } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-background-light/50 backdrop-blur-sm border-b border-border-color">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
        <input
          type="text"
          placeholder="Busque tarefas, projetos, contatos..."
          className="bg-background-light border border-border-color rounded-lg pl-10 pr-4 py-2 w-64 md:w-96 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-cyan transition-all"
        />
      </div>
      <div className="flex items-center space-x-6">
        <motion.button whileHover={{ scale: 1.1 }} className="relative text-text-secondary hover:text-text-primary">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-cyan"></span>
          </span>
        </motion.button>
        <div className="flex items-center space-x-3">
          <img
            src="https://i.pravatar.cc/40?u=ana"
            alt="Ana"
            className="w-10 h-10 rounded-full border-2 border-accent-purple"
          />
          <div className="hidden lg:block">
            <p className="font-semibold text-text-primary">Ana</p>
            <p className="text-xs text-text-secondary">Gerente de Projetos</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
