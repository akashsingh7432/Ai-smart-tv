
import React from 'react';
import { TVState } from '../types';
import { Power, Volume2, VolumeX, ChevronUp, ChevronDown, RefreshCw } from 'lucide-react';

interface RemoteProps {
  state: TVState;
  onPower: () => void;
  onChannelChange: (val: number) => void;
  onVolumeChange: (val: number) => void;
  onMute: () => void;
}

// Define the properties for the RemoteButton component
interface RemoteButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  danger?: boolean;
  small?: boolean;
}

// Fixed: Moved RemoteButton outside of the main component and typed it as React.FC 
// to ensure React correctly handles children and the reserved 'key' prop.
const RemoteButton: React.FC<RemoteButtonProps> = ({ 
  children, 
  onClick, 
  className = "", 
  danger = false, 
  small = false 
}) => (
  <button
    onClick={onClick}
    className={`
      relative flex items-center justify-center rounded-xl transition-all active:scale-95 active:translate-y-0.5
      ${small ? 'w-10 h-10 text-sm' : 'w-14 h-14 text-lg'}
      ${danger 
        ? 'bg-red-600 hover:bg-red-500 shadow-[0_4px_0_#991b1b]' 
        : 'bg-[#222] hover:bg-[#333] shadow-[0_4px_0_#111]'}
      ${className}
      text-white font-bold
    `}
  >
    {children}
  </button>
);

const Remote: React.FC<RemoteProps> = ({ state, onPower, onChannelChange, onVolumeChange, onMute }) => {
  return (
    <div className="w-56 bg-[#1a1a1a] rounded-[3rem] p-6 shadow-2xl border-t border-white/10 flex flex-col gap-8 relative select-none">
      {/* IR Blaster Emitter */}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-[#111] rounded-full blur-[1px]"></div>

      {/* Top Section: Power & Branding */}
      <div className="flex justify-between items-center px-2">
        <span className="text-[10px] text-white/20 font-black tracking-widest italic">GEMINI PRO</span>
        <RemoteButton onClick={onPower} danger small>
          <Power size={18} />
        </RemoteButton>
      </div>

      {/* Number Pad */}
      <div className="grid grid-cols-3 gap-3 px-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <RemoteButton 
            key={n} 
            onClick={() => state.power && onChannelChange(n)} 
            small 
            className={!state.power ? "opacity-30 cursor-not-allowed" : ""}
          >
            {n}
          </RemoteButton>
        ))}
        <div className="col-start-2">
           <RemoteButton 
            onClick={() => state.power && onChannelChange(0)} 
            small 
            className={!state.power ? "opacity-30 cursor-not-allowed" : ""}
          >
            0
          </RemoteButton>
        </div>
      </div>

      {/* Controls: Volume & Channel */}
      <div className="flex justify-between items-center px-2">
        <div className="flex flex-col gap-3 items-center">
          <RemoteButton onClick={() => state.power && onVolumeChange(5)} small>
            <ChevronUp size={16} />
          </RemoteButton>
          <span className="text-[10px] text-white/40 font-bold">VOL</span>
          <RemoteButton onClick={() => state.power && onVolumeChange(-5)} small>
            <ChevronDown size={16} />
          </RemoteButton>
        </div>

        <div className="flex flex-col gap-3 items-center">
           <RemoteButton onClick={() => state.power && onChannelChange(state.channel + 1)} small>
            <ChevronUp size={16} />
          </RemoteButton>
          <span className="text-[10px] text-white/40 font-bold">CH</span>
          <RemoteButton onClick={() => state.power && onChannelChange(state.channel - 1)} small>
            <ChevronDown size={16} />
          </RemoteButton>
        </div>
      </div>

      {/* Bottom Actions: Mute & Source */}
      <div className="flex justify-around items-center px-2 mt-2">
        <RemoteButton onClick={() => state.power && onMute()} small className="!rounded-full">
          {state.isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </RemoteButton>
        <RemoteButton onClick={() => state.power && onChannelChange(1)} small className="!rounded-full bg-blue-900 shadow-[0_4px_0_#1e3a8a]">
          <RefreshCw size={16} />
        </RemoteButton>
      </div>

      {/* Grip Texture at bottom */}
      <div className="mt-4 flex justify-center gap-1">
        <div className="w-1 h-8 bg-black/20 rounded-full"></div>
        <div className="w-1 h-8 bg-black/20 rounded-full"></div>
        <div className="w-1 h-8 bg-black/20 rounded-full"></div>
      </div>
    </div>
  );
};

export default Remote;
