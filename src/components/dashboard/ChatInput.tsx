import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Send } from 'lucide-react';

const ChatInput: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative"
    >
      <input
        type="text"
        placeholder="Diga a Jarvis o que fazer... (ex: 'Crie uma tarefa para o time de dev')"
        className="w-full bg-background-light border border-border-color rounded-xl pl-6 pr-24 py-4 text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-cyan transition-all text-lg"
      />
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-3">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="text-text-secondary hover:text-accent-cyan">
          <Mic size={24} />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1 }} 
          whileTap={{ scale: 0.9 }} 
          className="bg-primary p-2 rounded-lg text-white hover:bg-blue-500"
        >
          <Send size={22} />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ChatInput;
