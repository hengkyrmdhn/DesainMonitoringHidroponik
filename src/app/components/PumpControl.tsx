import { Card } from './ui/card';
import { Button } from './ui/button';

interface PumpControlProps {
  title: string;
  buttonLabels: string[];
  activeButtons: boolean[];
  onToggle: (index: number) => void;
}

export function PumpControl({ title, buttonLabels, activeButtons, onToggle }: PumpControlProps) {
  return (
    <div className="relative">
      {/* 3D Shadow Layers */}
      <div className="absolute inset-0 bg-gray-900 rounded-xl transform translate-x-1 translate-y-1"></div>
      <div className="absolute inset-0 bg-gray-700 rounded-xl transform translate-x-0.5 translate-y-0.5"></div>
      
      <Card className="relative p-5 bg-white border-2 border-gray-900 rounded-xl shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
          <h3 className="text-sm text-black font-bold uppercase tracking-wide font-mono">{title}</h3>
        </div>
        <div className="flex gap-3">
          {buttonLabels.map((label, index) => (
            <button
              key={index}
              onClick={() => onToggle(index)}
              className={`relative flex-1 h-20 text-3xl font-bold transition-all rounded-lg border-2 font-mono ${
                activeButtons[index]
                  ? 'bg-black text-green-400 border-gray-900 shadow-lg shadow-green-400/20'
                  : 'bg-gray-100 text-gray-400 border-gray-300 hover:border-gray-400'
              }`}
              style={{
                fontFamily: "'Orbitron', monospace",
                textShadow: activeButtons[index] 
                  ? '0 0 10px rgba(34, 197, 94, 0.5)' 
                  : 'none'
              }}
            >
              {label}
              {activeButtons[index] && (
                <div className="absolute top-2 right-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              )}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}