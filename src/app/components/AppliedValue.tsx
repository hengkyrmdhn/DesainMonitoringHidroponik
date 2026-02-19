import { Card } from './ui/card';

interface AppliedValueProps {
  title: string;
  value: string;
  color?: string;
}

export function AppliedValue({ title, value, color = 'emerald' }: AppliedValueProps) {
  return (
    <div className="relative">
      {/* 3D Shadow Layers */}
      <div className="absolute inset-0 bg-gray-900 rounded-xl transform translate-x-1 translate-y-1"></div>
      <div className="absolute inset-0 bg-gray-700 rounded-xl transform translate-x-0.5 translate-y-0.5"></div>
      
      <Card className="relative p-5 bg-white border-2 border-gray-900 rounded-xl shadow-xl">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <h3 className="text-xs text-black font-bold uppercase tracking-wide font-mono">{title}</h3>
        </div>
        <div className="bg-black rounded-lg py-4 px-4 text-center border-2 border-gray-900">
          <span className="text-xl font-bold text-green-400 font-mono" style={{
            fontFamily: "'Orbitron', monospace",
            textShadow: '0 0 10px rgba(34, 197, 94, 0.5)'
          }}>
            {value}
          </span>
        </div>
      </Card>
    </div>
  );
}