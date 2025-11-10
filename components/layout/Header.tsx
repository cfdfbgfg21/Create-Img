
import React from 'react';
import { SparklesIcon } from '@heroicons/react/24/solid';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md rounded-2xl">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <SparklesIcon className="h-8 w-8 text-brand-primary" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            AI Image Studio
          </h1>
        </div>
        <div>
          {/* Auth button placeholder. In a real app, this would show user info or a login button. */}
           <button className="bg-brand-primary hover:bg-brand-secondary text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
