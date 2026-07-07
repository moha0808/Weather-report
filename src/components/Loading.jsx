import React from 'react';
import { motion } from 'framer-motion';

const Loading = () => {
  return (
    <div className="w-full flex flex-col gap-6 animate-pulse mt-6">
      <div className="glass rounded-3xl h-64 w-full bg-gray-300/20 dark:bg-gray-700/20"></div>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          <div className="glass rounded-3xl h-48 w-full bg-gray-300/20 dark:bg-gray-700/20"></div>
          <div className="glass rounded-3xl h-[400px] w-full bg-gray-300/20 dark:bg-gray-700/20"></div>
        </div>
        
        <div className="w-full md:w-1/3 flex flex-col gap-6">
          <div className="glass rounded-3xl h-96 w-full bg-gray-300/20 dark:bg-gray-700/20"></div>
          <div className="glass rounded-3xl h-[300px] w-full bg-gray-300/20 dark:bg-gray-700/20"></div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
