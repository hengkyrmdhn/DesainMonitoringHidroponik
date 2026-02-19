import { Card } from './ui/card';
import { Droplets, Thermometer, Wind, Activity, TrendingUp } from 'lucide-react';

interface SensorCardProps {
  title: string;
  value: number;
  unit: string;
  icon: 'ph' | 'temperature' | 'humidity' | 'tds' | 'waterLevel';
  min?: number;
  max?: number;
}

export function SensorCard({ title, value, unit, icon, min, max }: SensorCardProps) {
  const icons = {
    ph: Activity,
    temperature: Thermometer,
    humidity: Wind,
    tds: TrendingUp,
    waterLevel: Droplets,
  };

  const Icon = icons[icon];

  const getStatusColor = () => {
    if (min !== undefined && max !== undefined) {
      if (value < min || value > max) return 'text-red-500';
      return 'text-green-500';
    }
    return 'text-black';
  };

  const isOutOfRange = min !== undefined && max !== undefined && (value < min || value > max);

  return (
    <div className="relative group">
      {/* 3D Shadow Layers */}
      <div className="absolute inset-0 bg-gray-900 rounded-xl transform translate-x-1 translate-y-1"></div>
      <div className="absolute inset-0 bg-gray-700 rounded-xl transform translate-x-0.5 translate-y-0.5"></div>
      
      {/* Main Card */}
      <Card className={`relative p-5 bg-white rounded-xl border-2 ${
        isOutOfRange ? 'border-red-500 shadow-red-500/20' : 'border-gray-900'
      } shadow-xl transform transition-transform hover:translate-x-0.5 hover:translate-y-0.5`}>
        <div className="flex flex-col">
          {/* Title with Icon */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Icon className="w-4 h-4 text-white" />
            </div>
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{title}</p>
          </div>
          
          {/* Digital Display Value */}
          <div className="bg-black rounded-lg p-4 mb-2 relative overflow-hidden">
            {/* LED Grid Pattern */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)',
            }}></div>
            
            <div className="relative flex items-baseline justify-center gap-2">
              <span className={`text-4xl font-bold tracking-wider ${getStatusColor()}`} style={{
                fontFamily: "'Orbitron', monospace",
                textShadow: isOutOfRange 
                  ? '0 0 10px rgba(239, 68, 68, 0.5), 0 0 20px rgba(239, 68, 68, 0.3)' 
                  : '0 0 10px rgba(34, 197, 94, 0.5), 0 0 20px rgba(34, 197, 94, 0.3)'
              }}>
                {value.toFixed(1)}
              </span>
              <span className="text-sm text-gray-400 font-mono">{unit}</span>
            </div>
          </div>
          
          {/* Range Info */}
          {min !== undefined && max !== undefined && (
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 font-mono">
                MIN: {min}
              </span>
              <span className="text-gray-400 font-mono">
                MAX: {max}
              </span>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}