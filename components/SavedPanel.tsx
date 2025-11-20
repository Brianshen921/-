import React from 'react';
import { TripData } from '../types';

interface SavedPanelProps {
  isOpen: boolean;
  onClose: () => void;
  savedTrips: TripData[];
  onDelete: (id: number) => void;
  onLoad: (trip: TripData) => void;
}

const SavedPanel: React.FC<SavedPanelProps> = ({ isOpen, onClose, savedTrips, onDelete, onLoad }) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[55] transition-opacity" onClick={onClose}></div>
      )}
      
      {/* Panel */}
      <div 
        className={`fixed inset-y-0 right-0 w-full md:w-[400px] bg-white shadow-2xl transform transition-transform duration-300 z-[60] overflow-y-auto ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8 sticky top-0 bg-white/95 backdrop-blur py-4 border-b z-10">
            <h3 className="text-2xl font-bold flex items-center text-gray-800">
              <i className="fas fa-heart text-red-500 mr-3"></i> 我的收藏
            </h3>
            <button 
              onClick={onClose} 
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          <div className="space-y-4 pb-10">
            {savedTrips.length === 0 ? (
              <div className="text-center text-gray-400 py-20 flex flex-col items-center">
                <i className="far fa-folder-open text-4xl mb-4 opacity-30"></i>
                <p>這裡空空如也</p>
                <p className="text-sm mt-1">快去收藏喜歡的行程吧！</p>
              </div>
            ) : (
              savedTrips.map((trip) => (
                <div 
                  key={trip.id} 
                  className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative group hover:shadow-md transition-all cursor-pointer hover:border-red-100 hover:bg-gray-50"
                  onClick={() => onLoad(trip)}
                >
                  <button 
                    onClick={(e) => { e.stopPropagation(); if(trip.id) onDelete(trip.id); }} 
                    className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 transition flex items-center justify-center z-10 shadow-sm opacity-0 group-hover:opacity-100 border border-gray-100"
                  >
                    <i className="fas fa-trash-alt text-xs"></i>
                  </button>
                  
                  <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-red-500 bg-red-50 px-2 py-0.5 rounded-full font-medium border border-red-100">
                            {trip.mood || '精選'}
                        </span>
                        <span className="text-xs text-gray-400">
                            <i className="far fa-calendar-alt mr-1"></i>
                            {trip.id ? new Date(trip.id).toLocaleDateString() : '未知日期'}
                        </span>
                      </div>
                      <h4 className="font-bold text-gray-800 text-lg leading-tight">{trip.theme}</h4>
                      <p className="text-xs text-gray-500 italic line-clamp-1 border-l-2 border-gray-300 pl-2">"{trip.quote}"</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SavedPanel;