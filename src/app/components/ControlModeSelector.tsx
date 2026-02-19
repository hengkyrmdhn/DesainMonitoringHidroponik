import { Card } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ControlMode } from '../types/hydroponic';

interface ControlModeSelectorProps {
  currentMode: ControlMode;
  onModeChange: (mode: ControlMode) => void;
}

export function ControlModeSelector({ currentMode, onModeChange }: ControlModeSelectorProps) {
  const modes: ControlMode[] = ['Auto', 'Manual'];
  const currentIndex = modes.indexOf(currentMode);

  const handlePrevious = () => {
    const newIndex = (currentIndex - 1 + modes.length) % modes.length;
    onModeChange(modes[newIndex]);
  };

  const handleNext = () => {
    const newIndex = (currentIndex + 1) % modes.length;
    onModeChange(modes[newIndex]);
  };

  return (
    <div className="relative">
      {/* 3D Shadow Layers */}
      <div className="absolute inset-0 bg-gray-900 rounded-xl transform translate-x-1 translate-y-1"></div>
      <div className="absolute inset-0 bg-gray-700 rounded-xl transform translate-x-0.5 translate-y-0.5"></div>
      
      <Card className="relative p-5 bg-white border-2 border-gray-900 rounded-xl shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
          <h3 className="text-sm text-black font-bold uppercase tracking-wide font-mono">Control Mode</h3>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrevious}
            className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 bg-black rounded-lg py-4 text-center border-2 border-gray-900">
            <span className="text-2xl font-bold text-green-400" style={{
              fontFamily: "'Orbitron', monospace",
              textShadow: '0 0 10px rgba(34, 197, 94, 0.5)'
            }}>
              {currentMode.toUpperCase()}
            </span>
          </div>
          <button
            onClick={handleNext}
            className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button className="px-6 py-2.5 bg-black text-white rounded-lg border-2 border-gray-900 font-bold font-mono hover:bg-gray-800 transition-colors">
            SET
          </button>
        </div>
      </Card>
    </div>
  );
}