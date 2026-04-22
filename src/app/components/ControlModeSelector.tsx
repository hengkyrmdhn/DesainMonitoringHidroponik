import { ChevronLeft, ChevronRight, Settings2 } from 'lucide-react';
import { ControlMode } from '../types/hydroponic';
import { useTheme } from '../context/ThemeContext';

interface ControlModeSelectorProps {
  currentMode: ControlMode;
  onModeChange: (mode: ControlMode) => void;
}

export function ControlModeSelector({ currentMode, onModeChange }: ControlModeSelectorProps) {
  const { theme } = useTheme();
  const modes: ControlMode[] = ['Auto', 'Manual'];
  const currentIndex = modes.indexOf(currentMode);
  const isAuto = currentMode === 'Auto';

  const handlePrevious = () => onModeChange(modes[(currentIndex - 1 + modes.length) % modes.length]);
  const handleNext = ()     => onModeChange(modes[(currentIndex + 1) % modes.length]);

  const modeColor  = isAuto ? '#10b981' : '#f59e0b';
  const modeGlow   = isAuto ? '0 0 12px rgba(16,185,129,0.6)' : '0 0 12px rgba(245,158,11,0.6)';
  const modeBg     = isAuto ? 'rgba(16,185,129,0.08)' : 'rgba(245,158,11,0.08)';
  const modeBorder = isAuto ? 'rgba(16,185,129,0.35)' : 'rgba(245,158,11,0.35)';
  const modeLabel  = isAuto ? 'AUTOMATED' : 'MANUAL CTL';
  const modeLabelColor  = isAuto ? '#10b981' : '#f59e0b';
  const modeLabelBorder = isAuto ? 'rgba(16,185,129,0.3)' : 'rgba(245,158,11,0.3)';
  const modeLabelBg     = isAuto ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)';

  const navBtn = (onClick: () => void, children: React.ReactNode) => (
    <button
      onClick={onClick}
      className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200"
      style={{ background: theme.btnBg, border: `1px solid ${theme.btnBorder}`, color: theme.btnColor, cursor: 'pointer' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = theme.btnHoverBg; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = theme.btnBg; }}
    >
      {children}
    </button>
  );

  return (
    <div
      className="rounded-2xl p-4 transition-all duration-300"
      style={{ background: theme.cardBg, border: `1px solid ${theme.cardBorder}`, boxShadow: theme.cardShadow }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: theme.btnBg }}>
          <Settings2 style={{ color: theme.textPrimary, width: 14, height: 14 }} />
        </div>
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.textSecondary, fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.12em' }}>
          Control Mode
        </h3>
        <div
          className="ml-auto px-2 py-0.5 rounded-full text-xs"
          style={{ background: modeLabelBg, color: modeLabelColor, border: `1px solid ${modeLabelBorder}`, fontFamily: "'Orbitron', monospace", fontSize: '9px', letterSpacing: '0.08em' }}
        >
          {modeLabel}
        </div>
      </div>

      {/* Selector */}
      <div className="flex items-center gap-3">
        {navBtn(handlePrevious, <ChevronLeft className="w-5 h-5" />)}

        <div
          className="flex-1 rounded-xl py-4 text-center relative overflow-hidden"
          style={{ background: modeBg, border: `1px solid ${modeBorder}` }}
        >
          <span
            className="relative text-2xl font-bold"
            style={{ fontFamily: "'Orbitron', monospace", color: modeColor, textShadow: modeGlow, letterSpacing: '0.1em' }}
          >
            {currentMode.toUpperCase()}
          </span>
        </div>

        {navBtn(handleNext, <ChevronRight className="w-5 h-5" />)}

        <button
          className="px-5 py-2.5 rounded-xl font-bold transition-all duration-200"
          style={{
            fontFamily: "'Orbitron', monospace", fontSize: '0.75rem', letterSpacing: '0.1em',
            background: 'linear-gradient(135deg, #065f46, #10b981)',
            color: '#ffffff', border: '1px solid rgba(16,185,129,0.5)',
            boxShadow: '0 0 16px rgba(16,185,129,0.25)', cursor: 'pointer',
          }}
        >
          SET
        </button>
      </div>
    </div>
  );
}