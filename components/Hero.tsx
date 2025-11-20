import React from 'react';

interface HeroProps {
  onStart: () => void;
}

const FeatureCard = ({ icon, title, desc, delay }: { icon: string; title: string; desc: string; delay: string }) => (
  <div className={`
    glass-card p-8 rounded-2xl transition-all duration-500 
    hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 group ${delay}
  `}>
    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white to-white/50 shadow-inner flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/60">
      <i className={`fas ${icon} text-3xl bg-clip-text text-transparent bg-gradient-to-br from-orange-500 to-rose-600`}></i>
    </div>
    <h3 className="font-bold text-xl text-gray-800 mb-3 tracking-tight">{title}</h3>
    <p className="text-gray-600 leading-relaxed opacity-90">{desc}</p>
  </div>
);

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 overflow-hidden">
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-white/30 rounded-full blur-2xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/3 right-10 w-32 h-32 bg-yellow-200/20 rounded-full blur-3xl animate-pulse-slow"></div>

      <div className="container max-w-6xl mx-auto px-4 flex flex-col items-center relative z-10">
        
        {/* Main Content */}
        <div className="text-center max-w-5xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-white/40 backdrop-blur-sm border border-white/50 text-rose-600 text-sm font-bold tracking-wide shadow-sm animate-fade-in-up">
             <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
              </span>
             全新 2.0 旅遊體驗
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight text-gray-900 drop-shadow-sm tracking-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            你的旅行，<br />
            由<span className="text-gradient bg-gradient-to-r from-orange-500 via-rose-500 to-purple-600">當下心情</span>定義
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            不再被繁瑣的攻略綁架。Code Therapy 透過情緒導航，
            為您精選 <span className="font-semibold text-gray-800 border-b-2 border-rose-300">4 大私房景點 + 2 餐道地美食</span>，
            找回旅行最純粹的治癒感。
          </p>
          
          <button 
            onClick={onStart} 
            className="animate-fade-in-up relative overflow-hidden bg-gray-900 text-white px-14 py-6 rounded-full text-xl font-bold shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:-translate-y-1 transition-all duration-300 group active:scale-95"
            style={{ animationDelay: '0.3s' }}
          >
            <span className="relative z-10 flex items-center gap-3">
              開始規劃旅程 <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
        </div>

        {/* Features Grid - More prominent */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <FeatureCard 
            icon="fa-heart-pulse" 
            title="情緒導航系統" 
            desc="心情不好想看海？還是想去山裡大叫？告訴我們你現在的感覺，系統即刻運算出最適合你的療癒路線。"
            delay="animate-float"
          />
          <FeatureCard 
            icon="fa-map-location-dot" 
            title="在地職人選點" 
            desc="拒絕觀光客陷阱！我們的資料庫由在地嚮導嚴選，只有當地人才知道的私房景點與巷弄美食。"
            delay="animate-float-delayed"
          />
          <FeatureCard 
            icon="fa-wand-magic-sparkles" 
            title="一鍵智能生成" 
            desc="無需動腦，自動串接最佳交通動線與時間安排。從早晨到日落，給您一份完整且流暢的深度提案。"
            delay="animate-float"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;