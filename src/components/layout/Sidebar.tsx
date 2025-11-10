import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  Bot, 
  LayoutDashboard, 
  Briefcase, 
  Calendar, 
  Users, 
  BarChart2, 
  Settings 
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: Briefcase, label: 'Projetos', href: '/projects' },
  { icon: Calendar, label: 'Agenda', href: '#' },
  { icon: Users, label: 'CRM', href: '#' },
  { icon: BarChart2, label: 'Analytics', href: '#' },
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="hidden md:flex flex-col w-20 bg-background-light border-r border-border-color p-4 justify-between items-center">
      <div>
        <Link to="/">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="bg-primary p-3 rounded-full mb-10 cursor-pointer"
          >
            <Bot className="text-white" size={24} />
          </motion.div>
        </Link>
        <nav className="flex flex-col space-y-6">
          {navItems.map((item, index) => {
            const isActive = location.pathname === item.href;
            return (
              <Link to={item.href} key={index} title={item.label}>
                <motion.div
                  whileHover={{ scale: 1.2, color: '#00F6FF' }}
                  className={`relative flex items-center justify-center transition-colors ${isActive ? 'text-accent-cyan' : 'text-text-secondary'}`}
                >
                  <item.icon size={24} />
                  {isActive && (
                    <motion.div 
                      className="absolute -right-4 w-1 h-6 bg-accent-cyan rounded-full"
                      layoutId="active-nav-indicator"
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </nav>
      </div>
      <motion.a
        href="#"
        whileHover={{ scale: 1.2, color: '#E0E0E0' }}
        className="text-text-secondary transition-colors"
        title="Configurações"
      >
        <Settings size={24} />
      </motion.a>
    </aside>
  );
};

export default Sidebar;
