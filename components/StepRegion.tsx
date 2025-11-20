import React from 'react';
import { RegionType } from '../types';

interface StepRegionProps {
  selectedRegion: RegionType | null;
  onSelect: (region: RegionType) => void;
  onGenerate: () => void;
  canGenerate: boolean;
}

const regions: { id: RegionType; icon: string; label: string; sub: string }[] = [
  { id: 'north', icon: '🏙️', label: '北部', sub: '繁華與山海' },
  { id: 'central', icon: '☀️', label: '中部', sub: '人文與氣候' },
  { id: 'south', icon: '🌴', label: '南部', sub: '熱情與古蹟' },
  { id: 'east', icon: '🏔️', label: '東部', sub: '純淨大自然' },
];

const StepRegion: React.FC<StepRegionProps> = ({ selectedRegion, onSelect, onGenerate, canGenerate }) => {
  return (
    <div id="step-region" className="fade-in mb-24 scroll-mt-24">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/50 backdrop-blur border border-white text-blue-500 font-bold text-lg mb-6 shadow-sm">02</div>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 drop-shadow-sm">想去哪裡探索？</h2>
        <p className="text-gray-600 mt-4 text-lg">選擇一個目的地，展開未知的旅程</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4 mb-20 max-w-5xl mx-auto">
        {regions.map((region) => (
          <div
            key={region.id}
            onClick={() => onSelect(region.id)}
            className={`
              relative p-6 rounded-[2rem] cursor-pointer transition-all duration-300 group overflow-hidden backdrop-blur-md
              ${selectedRegion === region.id 
                ? 'bg-gradient-to-br from-blue-50/90 to-indigo-50/90 shadow-xl ring-4 ring-white ring-opacity-60' 
                : 'glass-card hover:shadow-xl hover:bg-white/60 hover:-translate-y-2'}
            `}
          >
            <div className="flex flex-col items-center z-10 relative">
                <div className="w-24 h-24 rounded-full bg-white/80 shadow-inner flex items-center justify-center text-5xl mb-5 group-hover:scale-110 transition-transform duration-300 border border-white">
                    {region.icon}
                </div>
                <div className="font-bold text-xl text-gray-800 mb-1">{region.label}</div>
                <div className="text-sm text-gray-500 font-medium tracking-wide">{region.sub}</div>
            </div>
            
            {/* Decorative Background Circle */}
            <div className={`absolute -bottom-6 -right-6 w-28 h-28 rounded-full opacity-20 transition-transform duration-500 blur-xl ${selectedRegion === region.id ? 'bg-blue-400 scale-150' : 'bg-gray-300 scale-100 group-hover:scale-125'}`}></div>
          </div>
        ))}
      </div>

      <div className="text-center pb-10">
        <button
          id="generate-btn"
          onClick={onGenerate}
          disabled={!canGenerate}
          className={`
            relative px-20 py-6 rounded-full text-xl font-bold shadow-2xl transition-all transform duration-300 overflow-hidden group
            ${canGenerate 
              ? 'bg-gray-900 text-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-105 hover:-translate-y-1' 
              : 'bg-gray-200/50 backdrop-blur text-gray-400 cursor-not-allowed border border-gray-300'}
          `}
        >
          <span className="relative z-10 flex items-center gap-3">
            {canGenerate ? (
                <>
                    <i className="fas fa-wand-magic-sparkles text-yellow-400 animate-pulse"></i> 生成專屬行程
                </>
            ) : '請先選擇地區'}
          </span>
          {canGenerate && (
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          )}
        </button>
      </div>
    </div>
  );
};

export default StepRegion;