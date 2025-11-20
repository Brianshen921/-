import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StepMood from './components/StepMood';
import StepRegion from './components/StepRegion';
import Loading from './components/Loading';
import TripResult from './components/TripResult';
import SavedPanel from './components/SavedPanel';
import ShareModal from './components/ShareModal';
import Toast from './components/Toast';
import { TripData, MoodType, RegionType } from './types';
import { TRIP_DATABASE } from './constants';

function App() {
  const [step, setStep] = useState<'hero' | 'mood' | 'region' | 'loading' | 'result'>('hero');
  const [selection, setSelection] = useState<{ mood: MoodType | null; region: RegionType | null }>({ mood: null, region: null });
  const [currentTrip, setCurrentTrip] = useState<TripData | null>(null);
  const [savedTrips, setSavedTrips] = useState<TripData[]>([]);
  const [isSavedPanelOpen, setIsSavedPanelOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });
  const [progress, setProgress] = useState(0);

  // Load saved trips from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ct_saved');
    if (saved) {
      try {
        setSavedTrips(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved trips", e);
      }
    }
    
    // Check URL params
    const hash = window.location.hash.substring(1);
    const params = new URLSearchParams(hash);
    const moodParam = params.get('mood') as MoodType;
    const regionParam = params.get('region') as RegionType;

    if (moodParam && regionParam) {
      setSelection({ mood: moodParam, region: regionParam });
      setStep('loading');
      generateTrip(moodParam, regionParam);
    }
  }, []);

  const updateProgress = (val: number) => {
    setProgress(val);
  };

  const handleStart = () => {
    setStep('mood');
    updateProgress(25);
    window.scrollTo(0, 0);
  };

  const handleMoodSelect = (mood: MoodType) => {
    setSelection(prev => ({ ...prev, mood }));
    updateProgress(50);
    setStep('region');
    
    // Auto scroll to StepRegion
    setTimeout(() => {
      const regionElement = document.getElementById('step-region');
      if (regionElement) {
        regionElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleRegionSelect = (region: RegionType) => {
    setSelection(prev => ({ ...prev, region }));
    updateProgress(75);

    // Auto scroll to Generate button
    setTimeout(() => {
      const btnElement = document.getElementById('generate-btn');
      if (btnElement) {
        btnElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const generateTrip = (mood: MoodType, region: RegionType) => {
    setStep('loading');
    updateProgress(90);
    
    setTimeout(() => {
      let data = TRIP_DATABASE[region]?.[mood];
      
      // Fallback logic
      if (!data) {
        const fallbackRegion = TRIP_DATABASE[region] || {};
        const fallbackKey = Object.keys(fallbackRegion)[0];
        if (fallbackKey) {
            data = { ...fallbackRegion[fallbackKey], theme: fallbackRegion[fallbackKey].theme + " (推薦)" };
        }
      }

      if (data) {
        const newTrip: TripData = {
          ...data,
          mood,
          region,
          id: Date.now() // Temporary ID for current session view, will be fixed on save
        };
        setCurrentTrip(newTrip);
        setStep('result');
        updateProgress(100);
        window.scrollTo(0, 0);
      } else {
         // Should not happen with static DB, but handle gracefully
         setStep('region');
         showToast("抱歉，找不到符合的行程");
      }
    }, 1500);
  };

  const handleGenerate = () => {
    if (selection.mood && selection.region) {
      generateTrip(selection.mood, selection.region);
    }
  };

  const handleSave = () => {
    if (!currentTrip) return;
    
    const alreadySaved = savedTrips.some(t => t.theme === currentTrip.theme && t.region === currentTrip.region);
    
    if (alreadySaved) {
      showToast('行程已存在於收藏中');
      return;
    }

    const newSaved = [...savedTrips, { ...currentTrip, id: Date.now() }];
    setSavedTrips(newSaved);
    localStorage.setItem('ct_saved', JSON.stringify(newSaved));
    showToast('行程已收藏');
  };

  const handleDeleteSaved = (id: number) => {
    const newSaved = savedTrips.filter(t => t.id !== id);
    setSavedTrips(newSaved);
    localStorage.setItem('ct_saved', JSON.stringify(newSaved));
  };

  const handleLoadSaved = (trip: TripData) => {
    setCurrentTrip(trip);
    setSelection({ mood: trip.mood || null, region: trip.region || null });
    setStep('result');
    setIsSavedPanelOpen(false);
    window.scrollTo(0, 0);
  };

  const handleReset = () => {
    setStep('hero');
    setSelection({ mood: null, region: null });
    setCurrentTrip(null);
    setProgress(0);
    window.location.hash = '';
    window.scrollTo(0, 0);
  };

  const showToast = (message: string) => {
    setToast({ message, show: true });
  };

  const handleShareCopy = () => {
    if (currentTrip) {
      const url = `${window.location.origin}${window.location.pathname}#mood=${selection.mood}&region=${selection.region}`;
      navigator.clipboard.writeText(url).then(() => {
        showToast('連結已複製');
      });
    }
  };

  const isSaved = currentTrip ? savedTrips.some(t => t.theme === currentTrip.theme && t.region === currentTrip.region) : false;

  return (
    <div className="min-h-screen font-sans text-gray-800 relative">
      
      {/* Global Noise Texture */}
      <div className="noise-overlay"></div>

      {/* Progress Bar */}
      {step !== 'hero' && (
        <div className="fixed top-0 left-0 w-full h-1.5 z-[60] bg-white/20 backdrop-blur">
          <div 
            className="h-full bg-gradient-to-r from-rose-400 to-orange-500 transition-all duration-700 ease-out shadow-[0_0_10px_rgba(255,100,100,0.5)]" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}

      <Navbar 
        savedCount={savedTrips.length} 
        onOpenSaved={() => setIsSavedPanelOpen(true)}
        onReset={handleReset}
      />

      {step === 'hero' && <Hero onStart={handleStart} />}

      {step !== 'hero' && (
        <main id="app-container" className="max-w-6xl mx-auto px-4 py-24 min-h-screen relative z-10">
          {(step === 'mood' || step === 'region') && (
            <StepMood selectedMood={selection.mood} onSelect={handleMoodSelect} />
          )}
          
          {(step === 'region') && selection.mood && (
             <StepRegion 
                selectedRegion={selection.region} 
                onSelect={handleRegionSelect} 
                onGenerate={handleGenerate}
                canGenerate={!!selection.region}
             />
          )}

          {step === 'loading' && <Loading />}

          {step === 'result' && currentTrip && (
            <TripResult 
              data={currentTrip} 
              isSaved={isSaved} 
              onSave={handleSave} 
              onShare={() => setIsShareModalOpen(true)} 
              onReset={handleReset} 
            />
          )}
        </main>
      )}

      <SavedPanel 
        isOpen={isSavedPanelOpen} 
        onClose={() => setIsSavedPanelOpen(false)} 
        savedTrips={savedTrips}
        onDelete={handleDeleteSaved}
        onLoad={handleLoadSaved}
      />

      <ShareModal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
        url={`${window.location.origin}${window.location.pathname}#mood=${selection.mood}&region=${selection.region}`}
        title={currentTrip?.theme || ''}
        onCopy={handleShareCopy}
      />

      <Toast 
        message={toast.message} 
        isVisible={toast.show} 
        onClose={() => setToast(prev => ({ ...prev, show: false }))} 
      />
    </div>
  );
}

export default App;