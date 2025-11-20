import React from 'react';

const Loading: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 border-4 border-red-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-red-500 rounded-full border-t-transparent animate-spin"></div>
        <i className="fas fa-map-marked-alt text-red-500 text-2xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></i>
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-2">行程規劃中...</h3>
      <p className="text-gray-500 animate-pulse">正在搜尋最佳路線...</p>
    </div>
  );
};

export default Loading;