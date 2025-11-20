import React, { useEffect, useRef, useState } from 'react';
import { TripData, Spot } from '../types';

interface TripResultProps {
  data: TripData;
  isSaved: boolean;
  onSave: () => void;
  onShare: () => void;
  onReset: () => void;
}

// Intersection Observer Hook for Scroll Reveal
const useOnScreen = (options: IntersectionObserverInit) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect(); // Only trigger once
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.disconnect();
    };
  }, [ref, options]);

  return [ref, isVisible] as const;
};

// Lazy Image Component for User Avatars (Cartoon Style)
const LazyAvatar = ({ seed }: { seed: string }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  // 使用 DiceBear API 的 Avataaars 風格，這是色彩豐富的卡通人物風格
  const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffdfbf,ffd5dc&radius=50`;

  return (
    <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white flex-shrink-0 shadow-md border-2 border-white ring-2 ring-white/50">
      <img
        src={avatarUrl}
        alt="User Avatar"
        loading="lazy"
        className={`w-full h-full object-cover transition-all duration-500 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
};

const SpotCard = ({ spot, index }: { spot: Spot; index: number }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  const isFood = spot.type === 'food';
  
  return (
    <div 
      ref={ref}
      className={`
        relative flex flex-col md:flex-row items-start md:items-center md:justify-between gap-8 
        transition-all duration-1000 transform cubic-bezier(0.4, 0, 0.2, 1)
        ${isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-16 blur-sm'}
        ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}
      `}
    >
      {/* Timeline Node */}
      <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-14 h-14 rounded-full bg-white/40 backdrop-blur border-4 border-white shadow-xl flex items-center justify-center z-10 mt-1 md:mt-0">
         <div className={`w-full h-full rounded-full flex items-center justify-center text-white shadow-inner m-1 ${isFood ? 'bg-gradient-to-br from-orange-400 to-red-500' : 'bg-gradient-to-br from-blue-400 to-indigo-500'}`} style={{ width: 'calc(100% - 8px)', height: 'calc(100% - 8px)' }}>
           <i className={`fas ${isFood ? 'fa-utensils' : 'fa-camera'} text-lg`}></i>
         </div>
      </div>

      {/* Content Card */}
      <div className={`
        w-full md:w-[45%] ml-16 md:ml-0 p-0 glass-card rounded-3xl hover:shadow-2xl transition-all duration-300 group overflow-hidden
        ${index % 2 === 0 ? 'md:mr-auto md:pr-0' : 'md:ml-auto md:pl-0'}
      `}>
        <div className="p-6 md:p-8">
            <div className="flex justify-between items-start mb-5">
            <div>
                <span className={`
                    inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-2 tracking-wide shadow-sm
                    ${isFood ? 'text-white bg-gradient-to-r from-orange-400 to-red-500' : 'text-white bg-gradient-to-r from-blue-400 to-indigo-500'}
                `}>
                    {isFood ? '在地美食' : '必訪景點'}
                </span>
                <h3 className="font-bold text-2xl md:text-3xl text-gray-800 leading-tight mt-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-rose-600 transition-all duration-300">
                    {spot.name}
                </h3>
            </div>
            <span className="bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg font-mono tracking-wider shadow-lg">
                {spot.time}
            </span>
            </div>
            
            <p className="text-gray-700 text-base leading-relaxed mb-8 text-justify">
                {spot.desc}
            </p>
            
            {/* Reviews Section */}
            <div className="bg-white/50 rounded-2xl p-6 mb-6 border border-white/60">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-5 flex items-center gap-2">
                    <i className="fas fa-comments text-rose-400"></i> 旅人筆記
                </h4>
                <div className="space-y-5">
                    {spot.reviews.map((review, i) => (
                    <div key={i} className="flex gap-4 items-start group/review">
                        <LazyAvatar seed={spot.name + i + review.length} />
                        <div className="bg-white/80 p-4 rounded-2xl rounded-tl-none shadow-sm border border-white/50 flex-1 group-hover/review:shadow-md transition-shadow relative">
                            <p className="text-sm text-gray-700 leading-relaxed font-medium">{review}</p>
                        </div>
                    </div>
                    ))}
                </div>
            </div>

            <a 
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.name)}`} 
            target="_blank" 
            rel="noreferrer"
            className="w-full py-4 rounded-xl bg-white/80 text-gray-700 font-bold hover:bg-gray-900 hover:text-white flex items-center justify-center gap-2 transition-all duration-300 shadow-sm hover:shadow-lg group/btn"
            >
            <span>開啟地圖導航</span>
            <i className="fas fa-location-arrow group-hover/btn:translate-x-1 transition-transform"></i> 
            </a>
        </div>
      </div>
      
      {/* Empty space for layout balance */}
      <div className="hidden md:block w-[45%]"></div>
    </div>
  );
}

const TripResult: React.FC<TripResultProps> = ({ data, isSaved, onSave, onShare, onReset }) => {
  const regionNames: Record<string, string> = {
    north: '北部',
    central: '中部',
    south: '南部',
    east: '東部'
  };

  const moodConfig: Record<string, { gradient: string, icon: string }> = {
     relax: { gradient: 'from-teal-200 via-emerald-200 to-green-100', icon: '💆' },
     adventure: { gradient: 'from-orange-200 via-red-200 to-yellow-100', icon: '🧗' },
     artistic: { gradient: 'from-indigo-200 via-purple-200 to-pink-100', icon: '🎨' },
     chill: { gradient: 'from-pink-200 via-rose-200 to-red-100', icon: '🍰' }
  };

  const moodName = data.mood || 'relax';
  const config = moodConfig[moodName as keyof typeof moodConfig];
  const regionName = data.region ? regionNames[data.region] : '';

  return (
    <div className="fade-in pb-20">
       {/* Header */}
       <div className="mb-24 text-center relative py-10">
          {/* Dynamic Background for Header */}
          
          <div className="inline-flex items-center justify-center gap-3 mb-8 animate-float">
             <span className="px-5 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white text-gray-800 font-bold shadow-sm">
                <i className="fas fa-map-pin text-rose-500 mr-2"></i> {regionName}
             </span>
             <span className="px-5 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white text-gray-800 font-bold shadow-sm">
                <i className="fas fa-car-side text-blue-500 mr-2"></i> {data.transport}
             </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight tracking-tight drop-shadow-sm">
            {data.theme}
          </h1>
          
          <div className="max-w-3xl mx-auto">
            <p className="text-2xl md:text-3xl text-gray-700 font-serif leading-relaxed relative inline-block px-10">
                <i className="fas fa-quote-left text-white/60 absolute -top-6 -left-4 text-6xl drop-shadow-sm"></i>
                {data.quote}
                <i className="fas fa-quote-right text-white/60 absolute -bottom-6 -right-4 text-6xl drop-shadow-sm"></i>
            </p>
          </div>
       </div>

       {/* Timeline Container */}
       <div className="relative space-y-16 md:space-y-32 max-w-6xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-1 bg-white/50 -z-10 md:transform md:-translate-x-1/2 shadow-sm"></div>
          
          {data.spots.map((spot, index) => (
            <SpotCard key={index} spot={spot} index={index} />
          ))}

          {/* End Dot */}
          <div className="absolute -bottom-6 left-[21px] md:left-1/2 w-4 h-4 rounded-full bg-gray-400 md:-translate-x-1/2 border-2 border-white shadow"></div>
       </div>

       {/* Actions */}
       <div className="flex flex-col md:flex-row justify-center gap-5 mt-24 sticky bottom-8 z-40 pointer-events-none">
         <div className="glass p-3 rounded-2xl shadow-2xl border border-white/60 flex gap-3 pointer-events-auto transform hover:scale-105 transition-transform duration-300">
            <button 
            onClick={onSave} 
            className={`
                px-8 py-4 rounded-xl font-bold transition flex items-center justify-center min-w-[140px] shadow-sm
                ${isSaved 
                ? 'bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-red-300/50' 
                : 'bg-white text-gray-600 hover:text-rose-500 hover:bg-rose-50'}
            `}
            >
            <i className={`${isSaved ? 'fas' : 'far'} fa-heart mr-2 text-lg ${isSaved ? 'animate-ping-once' : ''}`}></i> 
            {isSaved ? '已收藏' : '收藏'}
            </button>
            
            <button 
            onClick={onShare} 
            className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition shadow-lg flex items-center justify-center"
            >
            <i className="fas fa-share-nodes mr-2"></i> 分享
            </button>
            
            <button 
            onClick={onReset} 
            className="bg-white text-gray-700 border border-gray-200 px-6 py-4 rounded-xl font-bold hover:bg-gray-100 transition flex items-center justify-center shadow-sm"
            title="重新規劃"
            >
            <i className="fas fa-rotate-right"></i>
            </button>
         </div>
       </div>
    </div>
  );
};

export default TripResult;