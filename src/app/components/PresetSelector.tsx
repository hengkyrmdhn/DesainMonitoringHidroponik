import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Preset } from '../types/hydroponic';

interface PresetSelectorProps {
  presets: Preset[];
  selectedPreset: Preset;
  onPresetChange: (preset: Preset) => void;
}

export function PresetSelector({ presets, selectedPreset, onPresetChange }: PresetSelectorProps) {
  const currentIndex = presets.findIndex((p) => p.id === selectedPreset.id);

  const handlePrevious = () => {
    const newIndex = (currentIndex - 1 + presets.length) % presets.length;
    onPresetChange(presets[newIndex]);
  };

  const handleNext = () => {
    const newIndex = (currentIndex + 1) % presets.length;
    onPresetChange(presets[newIndex]);
  };

  return (
    <div className="relative">
      {/* 3D Shadow Layers */}
      <div className="absolute inset-0 bg-gray-900 rounded-xl transform translate-x-1 translate-y-1"></div>
      <div className="absolute inset-0 bg-gray-700 rounded-xl transform translate-x-0.5 translate-y-0.5"></div>
      
      <Card className="relative p-5 bg-white border-2 border-gray-900 rounded-xl shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
          <h3 className="text-sm text-black font-bold uppercase tracking-wide font-mono">Presets</h3>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrevious}
            className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 bg-black rounded-lg p-4 border-2 border-gray-900">
            <p className="text-center font-bold text-green-400 mb-2" style={{
              fontFamily: "'Orbitron', monospace",
              textShadow: '0 0 10px rgba(34, 197, 94, 0.5)'
            }}>
              {selectedPreset.name.toUpperCase()}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="text-center">
                <p className="text-gray-400 font-mono">pH</p>
                <p className="text-green-400 font-bold font-mono">
                  {selectedPreset.phMin} - {selectedPreset.phMax}
                </p>
              </div>
              <div className="text-center">
                <p className="text-gray-400 font-mono">TDS</p>
                <p className="text-green-400 font-bold font-mono">
                  {selectedPreset.tdsMin} - {selectedPreset.tdsMax}
                </p>
              </div>
            </div>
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