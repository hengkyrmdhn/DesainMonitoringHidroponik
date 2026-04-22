import { ChevronLeft, ChevronRight, Sprout } from 'lucide-react';
import { Preset } from '../types/hydroponic';
import { useTheme } from '../context/ThemeContext';

interface PresetSelectorProps {
  presets: Preset[];
  selectedPreset: Preset;
  onPresetChange: (preset: Preset) => void;
}

export function PresetSelector({ presets, selectedPreset, onPresetChange }: PresetSelectorProps) {
  const { theme } = useTheme();
  const currentIndex = presets.findIndex((p) => p.id === selectedPreset.id);

  const handlePrevious = () => onPresetChange(presets[(currentIndex - 1 + presets.length) % presets.length]);
  const handleNext     = () => onPresetChange(presets[(currentIndex + 1) % presets.length]);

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
          <Sprout className="leaf-icon" style={{ color: theme.textPrimary, width: 14, height: 14 }} />
        </div>
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.textSecondary, fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.12em' }}>
          Presets
        </h3>
        <span className="ml-auto text-xs" style={{ color: theme.textDim, fontFamily: "'Rajdhani', sans-serif" }}>
          {currentIndex + 1} / {presets.length}
        </span>
      </div>

      {/* Selector */}
      <div className="flex items-center gap-3">
        {navBtn(handlePrevious, <ChevronLeft className="w-5 h-5" />)}

        <div
          className="flex-1 rounded-xl p-3 relative overflow-hidden"
          style={{ background: theme.displayBg, border: `1px solid ${theme.displayBorder}` }}
        >
          <p
            className="relative text-center font-bold mb-2"
            style={{ fontFamily: "'Orbitron', monospace", color: theme.textPrimary, textShadow: `0 0 12px ${theme.textPrimary}80`, fontSize: '0.8rem', letterSpacing: '0.08em' }}
          >
            {selectedPreset.name.toUpperCase()}
          </p>
          <div className="relative grid grid-cols-2 gap-2 text-xs">
            {[
              { label: 'pH',  val: `${selectedPreset.phMin} – ${selectedPreset.phMax}` },
              { label: 'TDS', val: `${selectedPreset.tdsMin} – ${selectedPreset.tdsMax}` },
            ].map(({ label, val }) => (
              <div
                key={label}
                className="text-center rounded-lg py-1.5"
                style={{ background: theme.btnBg, border: `1px solid ${theme.btnBorder}` }}
              >
                <p className="text-xs mb-0.5" style={{ color: theme.textDim, fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.08em' }}>{label}</p>
                <p className="font-bold" style={{ color: theme.textPrimary, fontFamily: "'Orbitron', monospace", fontSize: '0.65rem' }}>{val}</p>
              </div>
            ))}
          </div>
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