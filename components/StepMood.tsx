import React from 'react';
import { MoodType } from '../types';

interface StepMoodProps {
  selectedMood: MoodType | null;
  onSelect: (mood: MoodType) => void;
}

const moods: { id: MoodType; icon: string; label: string; desc: string; color: string }[] = [
  { id: 'relax', icon: '💆', label: '放空療癒', desc: '逃離塵囂，享受寧靜時光', color: 'bg-teal-50/80 border-teal-200 text-teal-700' },
  { id: 'adventure', icon: '🧗', label: '戶外冒險', desc: '挑戰自我，擁抱大自然', color: 'bg-orange-50/80 border-orange-200 text-orange-700' },
  { id: 'artistic', icon: '🎨', label: '文藝質感', desc: '漫步巷弄，品味生活美學', color: 'bg-purple-50/80 border-purple-200 text-purple-700' },
  { id: 'chill', icon: '🍰', label: '吃貨耍廢', desc: '盡情享受美食與慵懶', color: 'bg-pink-50/80 border-pink-200 text-pink-700' },
];

const StepMood: React.FC<StepMoodProps> = ({ selectedMood, onSelect }) => {
  return (
    <div className="fade-in mb-24 pt-10">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/50 backdrop-blur border border-white text-rose-500 font-bold text-lg mb-6 shadow-sm">01</div>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 drop-shadow-sm">現在的心情是？</h2>
        <p className="text-gray-600 mt-4 text-lg">聆聽內心的聲音，選擇最適合當下的頻率</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4">
        {moods.map((mood) => (
          <div
            key={mood.id}
            onClick={() => onSelect(mood.id)}
            className={`
              relative p-8 rounded-[2rem] cursor-pointer transition-all duration-300 group
              flex flex-col items-center text-center backdrop-blur-md
              ${selectedMood === mood.id 
                ? `shadow-2xl scale-105 ring-4 ring-white ring-opacity-60 ${mood.color}` 
                : 'glass-card hover:shadow-xl hover:-translate-y-2 hover:bg-white/60'}
            `}
          >
            <div className={`
                text-7xl mb-6 transition-transform duration-300 drop-shadow-sm
                ${selectedMood === mood.id ? 'scale-110 animate-bounce-slow' : 'group-hover:scale-110'}
            `}>
                {mood.icon}
            </div>
            <h3 className={`text-xl font-bold mb-2 ${selectedMood === mood.id ? 'text-gray-900' : 'text-gray-800'}`}>
                {mood.label}
            </h3>
            <p className={`text-sm leading-relaxed ${selectedMood === mood.id ? 'text-gray-700 font-medium' : 'text-gray-500'}`}>
                {mood.desc}
            </p>
            
            {selectedMood === mood.id && (
                <div className="absolute top-4 right-4 text-rose-500 bg-white rounded-full w-6 h-6 flex items-center justify-center shadow-sm">
                    <i className="fas fa-check text-xs"></i>
                </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepMood;