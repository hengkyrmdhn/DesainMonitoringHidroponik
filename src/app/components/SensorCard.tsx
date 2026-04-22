import { Droplets, Thermometer, Wind, Activity, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface SensorCardProps {
  title: string;
  value: number;
  unit: string;
  icon: 'ph' | 'temperature' | 'humidity' | 'tds' | 'waterLevel';
  min?: number;
  max?: number;
}

const iconConfig = {
  ph:          { Icon: Activity,    color: '#10b981', bg: 'rgba(16,185,129,0.15)' },
  temperature: { Icon: Thermometer, color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' },
  humidity:    { Icon: Wind,        color: '#38bdf8', bg: 'rgba(56,189,248,0.15)'  },
  tds:         { Icon: TrendingUp,  color: '#a78bfa', bg: 'rgba(167,139,250,0.15)' },
  waterLevel:  { Icon: Droplets,    color: '#06b6d4', bg: 'rgba(6,182,212,0.15)'  },
};

export function SensorCard({ title, value, unit, icon, min, max }: SensorCardProps) {
  const { theme } = useTheme();
  const { Icon, color, bg } = iconConfig[icon];
  const isOutOfRange = min !== undefined && max !== undefined && (value < min || value > max);

  const displayColor = isOutOfRange ? '#f87171' : color;
  const displayGlow  = isOutOfRange
    ? '0 0 12px rgba(248,113,113,0.5), 0 0 30px rgba(248,113,113,0.2)'
    : `0 0 12px ${color}60, 0 0 30px ${color}20`;

  const progressPercent =
    min !== undefined && max !== undefined
      ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
      : null;

  return (
    <div
      className="relative rounded-2xl p-4 transition-all duration-300 scan-overlay"
      style={{
        background: theme.cardBg,
        border: isOutOfRange ? '1px solid rgba(248,113,113,0.45)' : `1px solid ${theme.cardBorder}`,
        boxShadow: isOutOfRange ? '0 4px 20px rgba(248,113,113,0.15)' : theme.cardShadow,
        backdropFilter: 'blur(12px)',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = isOutOfRange ? 'rgba(248,113,113,0.7)' : theme.cardHoverBorder;
        el.style.transform = 'translateY(-3px)';
        el.style.boxShadow = isOutOfRange ? '0 8px 30px rgba(248,113,113,0.2)' : theme.cardHoverShadow;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = isOutOfRange ? 'rgba(248,113,113,0.45)' : theme.cardBorder;
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = isOutOfRange ? '0 4px 20px rgba(248,113,113,0.15)' : theme.cardShadow;
      }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: isOutOfRange ? 'rgba(248,113,113,0.15)' : bg }}
          >
            <Icon style={{ color: displayColor, width: 18, height: 18 }} />
          </div>
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: theme.textSecondary, fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.12em' }}
          >
            {title}
          </p>
        </div>
        {min !== undefined && max !== undefined && (
          isOutOfRange
            ? <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />
            : <CheckCircle2 className="w-4 h-4 opacity-70" style={{ color: '#10b981' }} />
        )}
      </div>

      {/* Digital display */}
      <div
        className="rounded-xl px-3 py-3 mb-3 relative overflow-hidden"
        style={{ background: theme.displayBg, border: `1px solid ${displayColor}22` }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, ${theme.displayGridLine} 3px, ${theme.displayGridLine} 4px)`,
          }}
        />
        <div className="relative flex items-baseline justify-center gap-1.5">
          <span
            className="text-3xl font-bold sensor-display"
            style={{ fontFamily: "'Orbitron', monospace", color: displayColor, textShadow: displayGlow, letterSpacing: '0.05em' }}
          >
            {value.toFixed(1)}
          </span>
          <span className="text-sm font-medium" style={{ color: `${displayColor}90`, fontFamily: "'Rajdhani', sans-serif" }}>
            {unit}
          </span>
        </div>
      </div>

      {/* Progress bar range */}
      {min !== undefined && max !== undefined && progressPercent !== null && (
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs font-mono" style={{ color: theme.textDim }}>MIN: {min}</span>
            <span className="text-xs font-mono" style={{ color: theme.textDim }}>MAX: {max}</span>
          </div>
          <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(128,128,128,0.15)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progressPercent}%`,
                background: isOutOfRange
                  ? 'linear-gradient(90deg, #f87171, #ef4444)'
                  : `linear-gradient(90deg, ${color}80, ${color})`,
                boxShadow: `0 0 8px ${displayColor}60`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}