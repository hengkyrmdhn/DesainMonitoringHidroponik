import { useTheme } from '../context/ThemeContext';

interface AppliedValueProps {
  title: string;
  value: string;
  color?: string;
}

export function AppliedValue({ title, value }: AppliedValueProps) {
  const { theme } = useTheme();

  return (
    <div
      className="rounded-2xl p-4 transition-all duration-300 relative overflow-hidden"
      style={{ background: theme.cardBg, border: `1px solid ${theme.cardBorder}`, boxShadow: theme.cardShadow }}
    >
      {/* Background accent orb */}
      <div
        className="absolute top-0 right-0 w-16 h-16 rounded-full opacity-10 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${theme.textPrimary}, transparent)`, transform: 'translate(25%, -25%)' }}
      />

      {/* Title */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1.5 h-4 rounded-full" style={{ background: `linear-gradient(180deg, ${theme.textPrimary}, #065f46)` }} />
        <h3
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: theme.textMuted, fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.12em' }}
        >
          {title}
        </h3>
      </div>

      {/* Value */}
      <div
        className="rounded-xl py-3 px-4 text-center relative overflow-hidden"
        style={{ background: theme.displayBg, border: `1px solid ${theme.displayBorder}` }}
      >
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 4px, ${theme.textPrimary} 4px, ${theme.textPrimary} 5px)`,
          }}
        />
        <span
          className="relative font-bold sensor-display"
          style={{ fontFamily: "'Orbitron', monospace", fontSize: '1rem', color: theme.textPrimary, textShadow: `0 0 12px ${theme.textPrimary}80`, letterSpacing: '0.05em' }}
        >
          {value}
        </span>
      </div>
    </div>
  );
}