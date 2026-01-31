import React, { useState, useCallback, useEffect } from 'react';
import TV from './components/TV';
import Remote from './components/Remote';
import { TVState } from './types';
import { MAX_CHANNELS, MAX_VOLUME } from './constants.tsx';
// Import the service you created in the services folder
import { fetchTrendingMovies } from './services/tmdbService';

const App: React.FC = () => {
  // 1. Existing TV UI State
  const [state, setState] = useState<TVState>({
    power: false,
    channel: 1,
    volume: 25,
    isMuted: false,
    isChanging: false
  });

  // 2. New State for TMDB Data
  const [movies, setMovies] = useState<any[]>([]);

  // 3. Fetch movies when the app loads
  useEffect(() => {
    fetchTrendingMovies().then(data => {
      setMovies(data);
    });
  }, []);

  const togglePower = useCallback(() => {
    setState(prev => ({ ...prev, power: !prev.power }));
  }, []);

  const changeChannel = useCallback((newChannel: number) => {
    if (!state.power) return;
    
    let val = newChannel;
    if (val > MAX_CHANNELS) val = 1;
    if (val < 1) val = MAX_CHANNELS;

    setState(prev => ({ ...prev, isChanging: true }));
    
    setTimeout(() => {
      setState(prev => ({ 
        ...prev, 
        channel: val, 
        isChanging: false 
      }));
    }, 400);
  }, [state.power]);

  const changeVolume = useCallback((delta: number) => {
    if (!state.power) return;
    setState(prev => ({
      ...prev,
      isMuted: false,
      volume: Math.min(MAX_VOLUME, Math.max(0, prev.volume + delta))
    }));
  }, [state.power]);

  const toggleMute = useCallback(() => {
    if (!state.power) return;
    setState(prev => ({ ...prev, isMuted: !prev.isMuted }));
  }, [state.power]);

  return (
    <div className="min-h-screen w-full bg-[#0f172a] flex flex-col lg:flex-row items-center justify-center p-8 gap-12 overflow-hidden selection:bg-blue-500/30">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Main Content: TV Display */}
      <div className="flex-1 w-full max-w-5xl flex flex-col items-center justify-center z-10">
        {/* Pass the movies data into the TV component */}
        <TV state={state} movies={movies} />
        
        <div className="w-[80%] h-4 bg-black/40 rounded-full blur-2xl mt-4"></div>
        
        <div className="mt-8 text-white/30 text-xs font-medium tracking-widest uppercase text-center max-w-md leading-relaxed">
          SMART-TV SIMULATOR v2 &bull; TRENDING MOVIES DATA PROVIDED BY TMDB
        </div>
      </div>

      {/* Interaction: Remote Control */}
      <div className="shrink-0 z-20 flex flex-col items-center">
        <Remote 
          state={state}
          onPower={togglePower}
          onChannelChange={changeChannel}
          onVolumeChange={changeVolume}
          onMute={toggleMute}
        />
        <div className="mt-4 text-white/20 text-[10px] font-bold tracking-widest uppercase">Remote Control Unit v2</div>
      </div>

      <footer className="fixed bottom-4 left-4 text-white/10 text-[10px] font-mono select-none">
        AAKASH SMART TV &copy; 2026 • SYSTEM STATUS: {state.power ? 'ACTIVE' : 'STANDBY'}
      </footer>
    </div>
  );
};

export default App;