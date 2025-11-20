import React from 'react';

interface NavbarProps {
  savedCount: number;
  onOpenSaved: () => void;
  onReset: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ savedCount, onOpenSaved, onReset }) => {
  return (
    <nav className="fixed w-full z-50 glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={onReset}
        >
          <i className="fas fa-suitcase-rolling text-red-500 text-2xl group-hover:rotate-12 transition-transform"></i>
          <span className="font-bold text-xl tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-600">
            Code Therapy
          </span>
        </div>
        <button 
          onClick={onOpenSaved} 
          className="text-gray-600 hover:text-red-500 font-medium flex items-center gap-2 transition py-2 px-3 rounded-lg hover:bg-gray-50"
        >
          <i className="fas fa-bookmark"></i> 
          <span>收藏</span> 
          {savedCount > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full shadow-sm animate-bounce">
              {savedCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;