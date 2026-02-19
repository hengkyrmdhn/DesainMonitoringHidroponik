import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ManualConfig } from '../types/hydroponic';

interface ManualPPMConfigProps {
  config: ManualConfig;
  onConfigChange: (config: ManualConfig) => void;
}

export function ManualPPMConfig({ config, onConfigChange }: ManualPPMConfigProps) {
  const [localConfig, setLocalConfig] = useState(config);

  const handleMinChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    setLocalConfig({ ...localConfig, minPPM: numValue });
  };

  const handleMaxChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    setLocalConfig({ ...localConfig, maxPPM: numValue });
  };

  const handleSetMin = () => {
    onConfigChange(localConfig);
  };

  const handleSetMax = () => {
    onConfigChange(localConfig);
  };

  return (
    <div className="relative">
      {/* 3D Shadow Layers */}
      <div className="absolute inset-0 bg-gray-900 rounded-xl transform translate-x-1 translate-y-1"></div>
      <div className="absolute inset-0 bg-gray-700 rounded-xl transform translate-x-0.5 translate-y-0.5"></div>
      
      <Card className="relative p-5 bg-white border-2 border-gray-900 rounded-xl shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
          <h3 className="text-sm text-black font-bold uppercase tracking-wide font-mono">Manual PPM Config</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 w-20">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span className="text-sm text-black font-bold font-mono">MIN</span>
            </div>
            <input
              type="number"
              value={localConfig.minPPM}
              onChange={(e) => handleMinChange(e.target.value)}
              className="flex-1 bg-black text-green-400 border-2 border-gray-900 rounded-lg px-4 py-2 font-bold font-mono focus:outline-none focus:ring-2 focus:ring-green-400"
              style={{
                fontFamily: "'Orbitron', monospace",
              }}
              placeholder="350"
            />
            <button
              onClick={handleSetMin}
              className="px-6 py-2 bg-black text-white rounded-lg border-2 border-gray-900 font-bold font-mono hover:bg-gray-800 transition-colors"
            >
              SET
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 w-20">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span className="text-sm text-black font-bold font-mono">MAX</span>
            </div>
            <input
              type="number"
              value={localConfig.maxPPM}
              onChange={(e) => handleMaxChange(e.target.value)}
              className="flex-1 bg-black text-green-400 border-2 border-gray-900 rounded-lg px-4 py-2 font-bold font-mono focus:outline-none focus:ring-2 focus:ring-green-400"
              style={{
                fontFamily: "'Orbitron', monospace",
              }}
              placeholder="550"
            />
            <button
              onClick={handleSetMax}
              className="px-6 py-2 bg-black text-white rounded-lg border-2 border-gray-900 font-bold font-mono hover:bg-gray-800 transition-colors"
            >
              SET
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}