import { Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface PumpControlProps {
  title: string;
  buttonLabels: string[];
  activeButtons: boolean[];
  onToggle: (index: number) => void;
}

export function PumpControl({ title, buttonLabels, activeButtons, onToggle }: PumpControlProps) {
  const { theme } = useTheme();
  const anyActive = activeButtons.some(Boolean);

  return (
    <div
      className="rounded-2xl p-4 transition-all duration-300"
      style={{
        background: theme.cardBg,
        border: anyActive ? '1px solid rgba(16,185,129,0.5)' : `1px solid ${theme.cardBorder}`,
        boxShadow: anyActive
          ? '0 4px 24px rgba(16,185,129,0.18), inset 0 1px 0 rgba(16,185,129,0.1)'
          : theme.cardShadow,
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: theme.btnBg }}>
          <Zap style={{ color: anyActive ? '#10b981' : theme.textDim, width: 14, height: 14 }} />
        </div>
        <h3
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: anyActive ? theme.textSecondary : theme.textMuted, fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.12em' }}
        >
          {title}
        </h3>
        {anyActive && (
          <div
            className="ml-auto px-2 py-0.5 rounded-full"
            style={{
              background: theme.btnBg,
              color: '#10b981',
              fontFamily: "'Orbitron', monospace",
              fontSize: '9px',
              letterSpacing: '0.1em',
              border: `1px solid ${theme.cardBorder}`,
            }}
          >
            ON
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        {buttonLabels.map((label, index) => (
          <button
            key={index}
            onClick={() => onToggle(index)}
            className="relative flex-1 h-16 font-bold transition-all duration-200 rounded-xl"
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: '1.4rem',
              background: activeButtons[index]
                ? 'linear-gradient(135deg, #065f46, #10b981)'
                : theme.btnBg,
              border: activeButtons[index]
                ? '1px solid rgba(16,185,129,0.6)'
                : `1px solid ${theme.btnBorder}`,
              color: activeButtons[index] ? '#ffffff' : theme.btnColor,
              boxShadow: activeButtons[index]
                ? '0 0 20px rgba(16,185,129,0.35), inset 0 1px 0 rgba(255,255,255,0.15)'
                : 'none',
              transform: activeButtons[index] ? 'scale(1.03)' : 'scale(1)',
              cursor: 'pointer',
            }}
          >
            {label}
            {activeButtons[index] && (
              <span
                className="absolute top-2 right-2 w-2 h-2 rounded-full"
                style={{ background: '#6ee7b7', boxShadow: '0 0 8px #6ee7b7' }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}