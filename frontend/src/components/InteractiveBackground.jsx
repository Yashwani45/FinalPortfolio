import React from 'react';
import { motion } from 'framer-motion';

const InteractiveBackground = () => {
  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden pointer-events-none bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
      {/* Light Overlay Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.8] dark:opacity-[0.4]" />

      {/* Floating Blurred Orbs */}
      <motion.div
        className="absolute top-[10%] left-[5%] w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full bg-gradient-to-tr from-indigo-500/20 to-purple-500/10 blur-[80px] md:blur-[120px] dark:from-indigo-600/10 dark:to-purple-600/5"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-[15%] right-[5%] w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full bg-gradient-to-tr from-pink-500/20 to-indigo-500/10 blur-[80px] md:blur-[120px] dark:from-pink-600/5 dark:to-indigo-600/10"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -50, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute top-[50%] left-[45%] w-[250px] h-[250px] md:w-[350px] md:h-[350px] rounded-full bg-gradient-to-tr from-cyan-500/15 to-blue-500/10 blur-[60px] md:blur-[100px] dark:from-cyan-600/5 dark:to-blue-600/5"
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 30, -20, 0],
          scale: [0.9, 1.05, 0.95, 0.9],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};

export default InteractiveBackground;
