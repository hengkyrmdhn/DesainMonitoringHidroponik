import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { ManualConfig } from '../types/hydroponic';
import { useTheme } from '../context/ThemeContext';

interface ManualPPMConfigProps {
  config: ManualConfig;
  onConfigChange: (config: ManualConfig) => void;
}

export function ManualPPMConfig({ config, onConfigChange }: ManualPPMConfigProps) {
  const { theme } = useTheme();
  const [localConfig, setLocalConfig] = useState(config);

  const handleMinChange = (value: string) => setLocalConfig({ ...localConfig, minPPM: parseFloat(value) || 0 });
  const handleMaxChange = (value: string) => setLocalConfig({ ...localConfig, maxPPM: parseFloat(value) || 0 });

  const rows = [
    {
      label: 'MIN PPM',
      dotColor: '#10b981',
      dotBg: theme.btnBg,
      dotBorder: theme.btnBorder,
      labelColor: theme.textPrimary,
      inputBorder: theme.inputBorder,
      inputColor: theme.inputColor,
      btnGrad: 'linear-gradient(135deg, #065f46, #10b981)',
      btnBorder: 'rgba(16,185,129,0.5)',
      btnGlow: '0 0 14px rgba(16,185,129,0.2)',
      value: localConfig.minPPM,
      onChange: handleMinChange,
      onSet: () => onConfigChange(localConfig),
      placeholder: '350',
    },
    {
      label: 'MAX PPM',
      dotColor: '#a78bfa',
      dotBg: 'rgba(167,139,250,0.1)',
      dotBorder: 'rgba(167,139,250,0.2)',
      labelColor: '#a78bfa',
      inputBorder: 'rgba(167,139,250,0.28)',
      inputColor: '#a78bfa',
      btnGrad: 'linear-gradient(135deg, #4c1d95, #7c3aed)',
      btnBorder: 'rgba(167,139,250,0.4)',
      btnGlow: '0 0 14px rgba(167,139,250,0.2)',
      value: localConfig.maxPPM,
      onChange: handleMaxChange,
      onSet: () => onConfigChange(localConfig),
      placeholder: '550',
    },
  ];

  return (
    <div
      className="rounded-2xl p-4 transition-all duration-300"
      style={{
        background: theme.cardBg,
        border: `1px solid ${theme.cardBorder}`,
        boxShadow: theme.cardShadow,
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: theme.btnBg }}
        >
          <SlidersHorizontal style={{ color: theme.textPrimary, width: 14, height: 14 }} />
        </div>
        <h3
          className="text-xs font-bold uppercase tracking-wider"
          style={{
            color: theme.textSecondary,
            fontFamily: "'Rajdhani', sans-serif",
            letterSpacing: '0.12em',
          }}
        >
          Manual PPM Config
        </h3>
      </div>

      {/* Rows */}
      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            {/* Label badge (own line) */}
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg mb-2"
              style={{
                background: row.dotBg,
                border: `1px solid ${row.dotBorder}`,
              }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: row.dotColor, boxShadow: `0 0 6px ${row.dotColor}` }}
              />
              <span
                className="text-xs font-bold"
                style={{
                  color: row.labelColor,
                  fontFamily: "'Orbitron', monospace",
                  fontSize: '0.6rem',
                  letterSpacing: '0.1em',
                }}
              >
                {row.label}
              </span>
            </div>

            {/* Input + SET button (second line) */}
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={row.value}
                onChange={(e) => row.onChange(e.target.value)}
                className="flex-1 min-w-0 rounded-xl px-3 py-2.5 font-bold focus:outline-none transition-all duration-200"
                style={{
                  fontFamily: "'Orbitron', monospace",
                  fontSize: '0.85rem',
                  background: theme.inputBg,
                  border: `1px solid ${row.inputBorder}`,
                  color: row.inputColor,
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.12)',
                }}
                onFocus={(e) => {
                  (e.target as HTMLInputElement).style.borderColor = row.dotColor;
                  (e.target as HTMLInputElement).style.boxShadow = `0 0 0 2px ${row.dotColor}22, inset 0 2px 4px rgba(0,0,0,0.12)`;
                }}
                onBlur={(e) => {
                  (e.target as HTMLInputElement).style.borderColor = row.inputBorder;
                  (e.target as HTMLInputElement).style.boxShadow = 'inset 0 2px 4px rgba(0,0,0,0.12)';
                }}
                placeholder={row.placeholder}
              />
              <button
                onClick={row.onSet}
                className="flex-shrink-0 rounded-xl font-bold transition-all duration-200"
                style={{
                  fontFamily: "'Orbitron', monospace",
                  fontSize: '0.65rem',
                  letterSpacing: '0.08em',
                  padding: '0.6rem 0.9rem',
                  background: row.btnGrad,
                  color: '#ffffff',
                  border: `1px solid ${row.btnBorder}`,
                  boxShadow: row.btnGlow,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                SET
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}