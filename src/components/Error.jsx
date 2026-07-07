import React from 'react';
import { CloudOff } from 'lucide-react';
import { motion } from 'framer-motion';

const Error = ({ message }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-3xl p-10 flex flex-col items-center justify-center text-center mt-10 max-w-md mx-auto"
    >
      <CloudOff className="w-20 h-20 text-red-400 mb-4" />
      <h2 className="text-2xl font-bold mb-2">Oops!</h2>
      <p className="text-gray-600 dark:text-gray-300">{message || 'Something went wrong.'}</p>
    </motion.div>
  );
};

export default Error;
