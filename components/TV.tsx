
import React, { useState, useEffect } from 'react';
import { TVState, ChannelInfo } from '../types';
import { CHANNELS } from '../constants.tsx';
import { fetchChannelContent, ChannelDescription } from '../services/tmdbService.ts';

interface TVProps {
  state: TVState;
}

const TV: React.FC<TVProps> = ({ state }) => {
  const [content, setContent] = useState<ChannelDescription | null>(null);
  const [loading, setLoading] = useState(false);
  const currentChannel = CHANNELS[state.channel - 1];

  useEffect(() => {
    if (state.power) {
      setLoading(true);
      fetchChannelContent(currentChannel.name, currentChannel.category).then(data => {
        setContent(data);
        setLoading(false);
      });
    }
  }, [state.channel, state.power, currentChannel.name, currentChannel.category]);

  const renderScreen = () => {
    if (!state.power) {
      return (
        <div className="w-full h-full bg-black flex items-center justify-center relative overflow-hidden">
           <div className="w-1 h-1 bg-white rounded-full opacity-20 scale-[50] blur-xl"></div>
        </div>
      );
    }

    if (state.isChanging) {
      return (
        <div className="w-full h-full bg-neutral-900 flex items-center justify-center noise opacity-50">
          <div className="text-white font-mono text-4xl">NO SIGNAL</div>
        </div>
      );
    }

    return (
      <div className="w-full h-full relative bg-black overflow-hidden group">
        {/* Background Channel Image */}
        <img 
          src={`${currentChannel.image}?auto=format&fit=crop&w=1280&h=720&q=80`} 
          alt={currentChannel.name}
          className="w-full h-full object-cover transition-opacity duration-1000"
        />

        {/* Overlay Layers */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>
        
        {/* CRT Effects */}
        <div className="absolute inset-0 crt-flicker pointer-events-none opacity-20 bg-[radial-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_100%),linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
        <div className="scanline"></div>

        {/* Channel Indicator */}
        <div className="absolute top-8 left-8 flex flex-col items-start drop-shadow-lg">
          <div className="bg-blue-600 text-white px-3 py-1 text-sm font-bold tracking-widest uppercase">
            CH {state.channel}
          </div>
          <div className="text-white text-3xl font-bold mt-1 tracking-tight">
            {currentChannel.name}
          </div>
        </div>

        {/* Gemini Content Overlay */}
        {content && !loading && (
          <div className="absolute bottom-16 left-8 right-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-white text-4xl font-black italic uppercase tracking-tighter mb-2">
              {content.title}
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl font-medium drop-shadow-md">
              {content.summary}
            </p>
          </div>
        )}

        {/* Ticker Tape */}
        <div className="absolute bottom-0 left-0 right-0 bg-red-700 h-10 flex items-center overflow-hidden border-t border-red-500/30">
          <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite] px-4">
            <span className="text-white font-mono font-bold uppercase tracking-widest text-sm flex items-center">
              <span className="bg-white text-red-700 px-2 mr-4 font-black">BREAKING</span>
              {content?.ticker || "CONNECTING TO GEMINI BROADCAST SERVICE..."}
              <span className="mx-8">•</span>
              {content?.ticker || "SYSTEM READY"}
              <span className="mx-8">•</span>
              {content?.ticker || "LIVE SIGNAL"}
            </span>
          </div>
        </div>

        {/* Volume HUD */}
        {state.volume > 0 && (
          <div className="absolute top-8 right-8 flex flex-col items-end">
             <div className="text-white text-xs font-bold mb-1">VOLUME</div>
             <div className="w-48 h-2 bg-white/20 rounded-full overflow-hidden flex">
                <div 
                  className="h-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${state.isMuted ? 0 : state.volume}%` }}
                ></div>
             </div>
          </div>
        )}

        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    );
  };

  return (
    <div className="relative w-full max-w-6xl aspect-video rounded-[3rem] p-6 bg-[#1a1a1a] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border-[12px] border-[#2a2a2a] bezel-reflection">
      {/* Speaker Grills */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-32 flex flex-col gap-1 px-1">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex-1 bg-black/40 rounded-full"></div>
        ))}
      </div>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-32 flex flex-col gap-1 px-1">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex-1 bg-black/40 rounded-full"></div>
        ))}
      </div>

      {/* Main Screen Container */}
      <div className="w-full h-full rounded-[2rem] overflow-hidden bg-black shadow-inner ring-4 ring-black/20">
        {renderScreen()}
      </div>

      {/* Power Indicator Light */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full transition-all duration-500 ${state.power ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-800'}`}></div>
        <div className="text-[10px] text-white/20 font-bold tracking-widest uppercase">GEMINI-OS V3.0</div>
      </div>
    </div>
  );
};

export default TV;
