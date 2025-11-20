import React, { useEffect, useState } from 'react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
  onCopy: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, url, title, onCopy }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isVisible && !isOpen) return null;

  const shareTo = (platform: string) => {
    const encodedUrl = encodeURIComponent(url);
    const encodedText = encodeURIComponent(`我在 Code Therapy 發現了一個超棒的「${title}」，快來看看！`);
    let link = '';

    if (platform === 'line') link = `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`;
    if (platform === 'facebook') link = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    if (platform === 'twitter') link = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`;

    window.open(link, '_blank');
  };

  return (
    <div className={`fixed inset-0 z-[70] flex items-center justify-center px-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className={`bg-white rounded-2xl shadow-2xl z-10 w-full max-w-md p-6 transform transition-all duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">分享你的完美行程</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        
        <div className="grid grid-cols-4 gap-4 mb-6">
          <button onClick={() => shareTo('line')} className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition-transform" style={{ background: '#06C755', color: 'white' }}>
              <i className="fab fa-line"></i>
            </div>
            <span className="text-xs text-gray-600 font-medium">LINE</span>
          </button>
          <button onClick={() => shareTo('facebook')} className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition-transform" style={{ background: '#1877F2', color: 'white' }}>
              <i className="fab fa-facebook-f"></i>
            </div>
            <span className="text-xs text-gray-600 font-medium">Facebook</span>
          </button>
          <button onClick={() => shareTo('twitter')} className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition-transform" style={{ background: '#000000', color: 'white' }}>
              <i className="fab fa-x-twitter"></i>
            </div>
            <span className="text-xs text-gray-600 font-medium">X</span>
          </button>
          <button onClick={onCopy} className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xl shadow-md group-hover:bg-gray-200 group-hover:scale-110 transition-transform">
              <i className="fas fa-link"></i>
            </div>
            <span className="text-xs text-gray-600 font-medium">複製連結</span>
          </button>
        </div>
        
        <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 flex items-center hover:border-gray-300 transition-colors">
          <input 
            type="text" 
            value={url} 
            readOnly 
            className="bg-transparent border-none text-gray-500 text-sm flex-1 focus:ring-0 px-2 w-full outline-none"
          />
          <button onClick={onCopy} className="text-blue-600 font-bold text-sm px-2 hover:text-blue-700 whitespace-nowrap">
            複製
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;