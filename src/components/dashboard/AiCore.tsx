import React from 'react';
import { motion } from 'framer-motion';

const AiCore: React.FC = () => {
  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
      {/* Outer Glow */}
      <motion.div
        className="absolute w-full h-full rounded-full bg-accent-cyan/10"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
      
      {/* Inner Sphere */}
      <motion.div
        className="relative w-4/5 h-4/5 rounded-full overflow-hidden"
        style={{
          background: 'radial-gradient(circle, #0A0F1E 20%, #7B61FF 80%)',
          boxShadow: 'inset 0 0 40px rgba(0, 246, 255, 0.5), 0 0 20px rgba(123, 97, 255, 0.4)',
        }}
      >
        {/* Animated lines */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 left-1/2 w-px h-full bg-accent-cyan/50"
            style={{ originY: 0.5, originX: 0.5 }}
            animate={{ rotate: [i * 60, i * 60 + 360] }}
            transition={{
              duration: 10 + i * 5,
              ease: "linear",
              repeat: Infinity,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default AiCore;
