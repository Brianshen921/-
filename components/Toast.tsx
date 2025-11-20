import React, { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, isVisible, onClose }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(onClose, 300); // Wait for animation
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <div 
      className={`
        fixed top-24 right-5 bg-white border-l-4 border-green-500 px-6 py-4 rounded-lg shadow-2xl 
        transform transition-all duration-300 z-[80] flex items-center gap-3
        ${show ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
    >
      <i className="fas fa-check-circle text-green-500 text-xl"></i>
      <div>
        <p className="font-bold text-gray-800">成功</p>
        <p className="text-sm text-gray-500">{message}</p>
      </div>
    </div>
  );
};

export default Toast;