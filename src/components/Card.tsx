
import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export const Card = ({ value, isFlipped, isMatched, onClick }: CardProps) => {
  return (
    <motion.div
      className={`aspect-square cursor-pointer ${
        isMatched ? 'invisible' : ''
      }`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div
        className={`w-full h-full relative transform transition-transform duration-300 transform-style-preserve-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        <div className="absolute w-full h-full bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg flex items-center justify-center transform-style-preserve-3d backface-hidden" />
        <div className="absolute w-full h-full bg-white rounded-xl shadow-lg flex items-center justify-center text-4xl transform rotate-y-180 backface-hidden">
          {value}
        </div>
      </div>
    </motion.div>
  );
};
