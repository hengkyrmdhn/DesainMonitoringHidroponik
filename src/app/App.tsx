import { useState, useEffect } from 'react';
import { SensorCard } from './components/SensorCard';
import { PumpControl } from './components/PumpControl';
import { ControlModeSelector } from './components/ControlModeSelector';
import { PresetSelector } from './components/PresetSelector';
import { AppliedValue } from './components/AppliedValue';
import { ManualPPMConfig } from './components/ManualPPMConfig';
import { SensorChart } from './components/SensorChart';
import { SensorData, ControlMode, Preset, ManualConfig, PumpStatus } from './types/hydroponic';
import { generateMockSensorData, generateHistoricalData, presets } from './utils/mockData';
import { Activity, Leaf, Wifi, Clock, Sun, Moon } from 'lucide-react';
import { ThemeProvider, useTheme } from './context/ThemeContext';

/* ─────────────── Inner App (uses theme) ─────────────── */
function AppContent() {
  const { theme, isDark, toggleTheme } = useTheme();

  const [currentSensorData, setCurrentSensorData] = useState<SensorData>(generateMockSensorData());
  const [historicalData, setHistoricalData] = useState<SensorData[]>(generateHistoricalData(24));
  const [pumpStatus, setPumpStatus] = useState<PumpStatus>({
    nutritionA: false,
    nutritionB: false,
    phPumpUp: false,
    phPumpDown: false,
  });
  const [controlMode, setControlMode] = useState<ControlMode>('Auto');
  const [selectedPreset, setSelectedPreset] = useState<Preset>(presets[0]);
  const [manualConfig, setManualConfig] = useState<ManualConfig>({ minPPM: 350, maxPPM: 550 });
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      const newData = generateMockSensorData();
      setCurrentSensorData(newData);
      setHistoricalData((prev) => [...prev, newData].slice(-25));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const clock = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(clock);
  }, []);

  const handleNutritionPumpToggle = (index: number) => {
    if (index === 0) setPumpStatus({ ...pumpStatus, nutritionA: !pumpStatus.nutritionA });
    else setPumpStatus({ ...pumpStatus, nutritionB: !pumpStatus.nutritionB });
  };
  const handlePhPumpToggle = (index: number) => {
    if (index === 0) setPumpStatus({ ...pumpStatus, phPumpUp: !pumpStatus.phPumpUp });
    else setPumpStatus({ ...pumpStatus, phPumpDown: !pumpStatus.phPumpDown });
  };

  const formatTime = (d: Date) =>
    d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const formatDate = (d: Date) =>
    d.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  /* Section label helper */
  const SectionLabel = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
    <div className="flex items-center gap-3 mb-4">
      <div
        className="flex items-center gap-2 px-3 py-1.5 rounded-full"
        style={{ background: theme.pillBg, border: `1px solid ${theme.pillBorder}` }}
      >
        {icon}
        <span
          className="text-xs font-bold tracking-widest"
          style={{ fontFamily: "'Orbitron', monospace", color: theme.pillText }}
        >
          {text}
        </span>
      </div>
      <div className="flex-1 h-px" style={{ background: theme.dividerLine }} />
    </div>
  );

  return (
    <div
      className="min-h-screen relative overflow-x-hidden transition-all duration-500"
      style={{ background: theme.pageGradient, fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
    >
      {/* Animated background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: theme.orb1,
            top: '-15%', left: '-10%',
            animation: 'float-up 9s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: theme.orb2,
            bottom: '5%', right: '-8%',
            animation: 'float-up 12s ease-in-out infinite',
            animationDelay: '-5s',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(${theme.gridColor} 1px, transparent 1px), linear-gradient(90deg, ${theme.gridColor} 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* ═══════════════ HEADER ═══════════════ */}
      <header
        className="relative z-20 transition-all duration-500"
        style={{
          background: theme.headerBg,
          borderBottom: `1px solid ${theme.headerBorder}`,
          boxShadow: theme.headerShadow,
        }}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #065f46, #10b981)', boxShadow: '0 0 20px rgba(16,185,129,0.38)' }}
              >
                <Leaf className="w-6 h-6 text-white leaf-icon" />
              </div>
              <div>
                <h1
                  className="text-xl font-bold tracking-widest"
                  style={{ fontFamily: "'Orbitron', monospace", letterSpacing: '0.15em', color: theme.textPrimary }}
                >
                  HYDROPONIC MONITOR
                </h1>
                <p
                  className="text-xs mt-0.5"
                  style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.1em', color: theme.textDim }}
                >
                  IoT System Control v2.0 — Smart Farming Dashboard
                </p>
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Clock */}
              <div
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg"
                style={{ background: theme.btnBg, border: `1px solid ${theme.btnBorder}` }}
              >
                <Clock className="w-4 h-4" style={{ color: theme.textPrimary }} />
                <div className="text-right">
                  <p className="text-xs font-mono leading-none" style={{ color: theme.textPrimary }}>{formatTime(currentTime)}</p>
                  <p className="text-xs leading-none mt-0.5" style={{ fontFamily: "'Rajdhani', sans-serif", color: theme.textDim }}>{formatDate(currentTime)}</p>
                </div>
              </div>

              {/* Live badge */}
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-lg"
                style={{ background: theme.btnBg, border: `1px solid ${theme.cardHoverBorder}` }}
              >
                <span className="status-dot-live" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold" style={{ fontFamily: "'Orbitron', monospace", letterSpacing: '0.1em', color: theme.textPrimary }}>LIVE</span>
                  <span className="text-xs" style={{ fontFamily: "'Rajdhani', sans-serif", color: theme.textDim }}>Connected</span>
                </div>
              </div>

              {/* WiFi icon */}
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: theme.btnBg, border: `1px solid ${theme.btnBorder}` }}
              >
                <Wifi className="w-5 h-5" style={{ color: theme.textPrimary }} />
              </div>

              {/* ── Dark / Light Toggle ── */}
              <button
                onClick={toggleTheme}
                className="relative w-16 h-9 rounded-full transition-all duration-400 flex items-center px-1"
                style={{
                  background: isDark
                    ? 'linear-gradient(135deg, #042b1e, #065f46)'
                    : 'linear-gradient(135deg, #bbf7d0, #6ee7b7)',
                  border: `1px solid ${isDark ? 'rgba(16,185,129,0.4)' : 'rgba(6,95,70,0.3)'}`,
                  boxShadow: isDark
                    ? '0 0 14px rgba(16,185,129,0.25), inset 0 1px 0 rgba(255,255,255,0.05)'
                    : '0 0 14px rgba(16,185,129,0.15), inset 0 1px 0 rgba(255,255,255,0.5)',
                  cursor: 'pointer',
                }}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {/* Track icons */}
                <Moon
                  className="absolute left-1.5 w-3.5 h-3.5 transition-opacity duration-300"
                  style={{ color: isDark ? '#6ee7b7' : 'transparent', opacity: isDark ? 1 : 0 }}
                />
                <Sun
                  className="absolute right-1.5 w-3.5 h-3.5 transition-opacity duration-300"
                  style={{ color: !isDark ? '#065f46' : 'transparent', opacity: !isDark ? 1 : 0 }}
                />
                {/* Thumb */}
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-400 shadow-md"
                  style={{
                    transform: isDark ? 'translateX(0)' : 'translateX(28px)',
                    background: isDark ? '#10b981' : '#ffffff',
                    boxShadow: isDark
                      ? '0 2px 8px rgba(16,185,129,0.5)'
                      : '0 2px 8px rgba(0,0,0,0.15)',
                  }}
                >
                  {isDark
                    ? <Moon className="w-3 h-3 text-white" />
                    : <Sun className="w-3 h-3 text-emerald-600" />
                  }
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ═══════════════ MAIN ═══════════════ */}
      <main className="container mx-auto px-4 py-8 relative z-10 space-y-7">

        {/* ROW 1 — 5 Sensor Cards */}
        <section>
          <SectionLabel
            icon={<Activity className="w-3.5 h-3.5 animate-pulse" style={{ color: theme.pillText }} />}
            text="REALTIME SENSORS"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <SensorCard title="pH Level" value={currentSensorData.ph} unit="pH" icon="ph" min={selectedPreset.phMin} max={selectedPreset.phMax} />
            <SensorCard title="Temperature" value={currentSensorData.temperature} unit="°C" icon="temperature" />
            <SensorCard title="Humidity" value={currentSensorData.humidity} unit="%" icon="humidity" />
            <SensorCard title="TDS" value={currentSensorData.tds} unit="ppm" icon="tds" min={selectedPreset.tdsMin} max={selectedPreset.tdsMax} />
            <SensorCard title="Water Level" value={currentSensorData.waterLevel} unit="%" icon="waterLevel" />
          </div>
        </section>

        {/* ROW 2 — Chart (2/3) + Pumps & Control Mode (1/3) */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SensorChart data={historicalData} />
          </div>
          <div className="space-y-5">
            <div>
              <SectionLabel
                icon={<div className="w-3 h-3 rounded-full animate-pulse" style={{ background: theme.pillText }} />}
                text="PUMP CONTROLS"
              />
              <div className="space-y-4">
                <PumpControl title="Nutrition Pump" buttonLabels={['A', 'B']} activeButtons={[pumpStatus.nutritionA, pumpStatus.nutritionB]} onToggle={handleNutritionPumpToggle} />
                <PumpControl title="pH Pump" buttonLabels={['↑', '↓']} activeButtons={[pumpStatus.phPumpUp, pumpStatus.phPumpDown]} onToggle={handlePhPumpToggle} />
              </div>
            </div>
            <div>
              <SectionLabel
                icon={<div className="w-3 h-3 rounded-full" style={{ background: '#22d3ee' }} />}
                text="CONTROL MODE"
              />
              <ControlModeSelector currentMode={controlMode} onModeChange={setControlMode} />
            </div>
          </div>
        </section>

        {/* ROW 3 — Presets | Applied Values | Manual PPM */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <SectionLabel
              icon={<div className="w-3 h-3 rounded-full" style={{ background: theme.pillText }} />}
              text="PRESETS"
            />
            <PresetSelector presets={presets} selectedPreset={selectedPreset} onPresetChange={setSelectedPreset} />
          </div>
          <div>
            <SectionLabel
              icon={<div className="w-3 h-3 rounded-full" style={{ background: '#22d3ee' }} />}
              text="APPLIED VALUES"
            />
            <div className="grid grid-cols-1 gap-4">
              <AppliedValue title="TDS Applied" value={`${selectedPreset.tdsMin} - ${selectedPreset.tdsMax}`} />
              <AppliedValue title="pH Applied" value={`${selectedPreset.phMin} - ${selectedPreset.phMax}`} />
            </div>
          </div>
          <div>
            <SectionLabel
              icon={<div className="w-3 h-3 rounded-full" style={{ background: '#a78bfa' }} />}
              text="MANUAL PPM"
            />
            <ManualPPMConfig config={manualConfig} onConfigChange={setManualConfig} />
          </div>
        </section>
      </main>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer
        className="relative z-10 mt-8 py-6 text-center transition-all duration-500"
        style={{ borderTop: `1px solid ${theme.footerBorder}`, background: theme.footerBg }}
      >
        <p className="text-sm" style={{ fontFamily: "'Orbitron', monospace", letterSpacing: '0.1em', color: theme.footerText }}>
          HYDROPONIC IoT MONITORING SYSTEM © 2026
        </p>
        <p className="text-xs mt-1" style={{ fontFamily: "'Rajdhani', sans-serif", color: theme.footerSubText }}>
          Smart Farming — Real-time Environmental Control
        </p>
      </footer>
    </div>
  );
}

/* ─────────────── Root with Provider ─────────────── */
export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}