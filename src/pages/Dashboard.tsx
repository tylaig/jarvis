import React from 'react';
import { motion } from 'framer-motion';
import AiCore from '../components/dashboard/AiCore';
import ChatInput from '../components/dashboard/ChatInput';

const Dashboard: React.FC = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center relative text-center">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-0 w-full pt-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary">Bem-vindo de volta, Ana</h1>
        <p className="text-text-secondary mt-2">Como posso te ajudar a ser mais produtivo hoje?</p>
      </motion.div>
      
      <div className="flex-grow flex items-center justify-center w-full">
        <AiCore />
      </div>

      <div className="w-full max-w-3xl px-4 pb-4">
        <ChatInput />
      </div>
    </div>
  );
};

export default Dashboard;
