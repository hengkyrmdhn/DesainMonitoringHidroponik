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
import { Activity, Grid3x3 } from 'lucide-react';

export default function App() {
  const [currentSensorData, setCurrentSensorData] = useState<SensorData>(generateMockSensorData());
  const [historicalData, setHistoricalData] = useState<SensorData[]>(generateHistoricalData(24));
  const [pumpStatus, setPumpStatus] = useState<PumpStatus>({
    nutritionA: false,
    nutritionB: false,
    phPump: false,
  });
  const [controlMode, setControlMode] = useState<ControlMode>('Auto');
  const [selectedPreset, setSelectedPreset] = useState<Preset>(presets[0]);
  const [manualConfig, setManualConfig] = useState<ManualConfig>({
    minPPM: 350,
    maxPPM: 550,
  });

  // Simulate real-time sensor updates
  useEffect(() => {
    const interval = setInterval(() => {
      const newData = generateMockSensorData();
      setCurrentSensorData(newData);
      
      // Add to historical data (keep last 24 entries)
      setHistoricalData((prev) => {
        const updated = [...prev, newData];
        return updated.slice(-25);
      });
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const handleNutritionPumpToggle = (index: number) => {
    if (index === 0) {
      setPumpStatus({ ...pumpStatus, nutritionA: !pumpStatus.nutritionA });
    } else {
      setPumpStatus({ ...pumpStatus, nutritionB: !pumpStatus.nutritionB });
    }
  };

  const handlePhPumpToggle = (index: number) => {
    setPumpStatus({ ...pumpStatus, phPump: !pumpStatus.phPump });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 relative overflow-hidden">
      {/* 3D Grid Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'center top'
        }}></div>
      </div>

      {/* Header */}
      <header className="relative bg-black text-white shadow-2xl border-b-4 border-gray-800">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                <Grid3x3 className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">HYDROPONIC MONITOR</h1>
                <p className="text-sm text-gray-400 font-mono">IoT System Control v2.0</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <Activity className="w-4 h-4 animate-pulse text-green-400" />
              <span className="text-sm font-mono">LIVE</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Control Panel */}
          <div className="space-y-6">
            {/* Realtime Sensors Section */}
            <section>
              <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2 font-mono">
                <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                REALTIME SENSORS
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <SensorCard
                  title="pH Level"
                  value={currentSensorData.ph}
                  unit="pH"
                  icon="ph"
                  min={selectedPreset.phMin}
                  max={selectedPreset.phMax}
                />
                <SensorCard
                  title="Temperature"
                  value={currentSensorData.temperature}
                  unit="°C"
                  icon="temperature"
                />
                <SensorCard
                  title="Humidity"
                  value={currentSensorData.humidity}
                  unit="%"
                  icon="humidity"
                />
                <SensorCard
                  title="TDS"
                  value={currentSensorData.tds}
                  unit="ppm"
                  icon="tds"
                  min={selectedPreset.tdsMin}
                  max={selectedPreset.tdsMax}
                />
                <SensorCard
                  title="Water Level"
                  value={currentSensorData.waterLevel}
                  unit="%"
                  icon="waterLevel"
                />
              </div>
            </section>

            {/* Pump Controls */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PumpControl
                title="Nutrition Pump"
                buttonLabels={['A', 'B']}
                activeButtons={[pumpStatus.nutritionA, pumpStatus.nutritionB]}
                onToggle={handleNutritionPumpToggle}
              />
              <PumpControl
                title="pH Pump"
                buttonLabels={['↑', '↓']}
                activeButtons={[pumpStatus.phPump, false]}
                onToggle={handlePhPumpToggle}
              />
            </section>

            {/* Control Mode */}
            <ControlModeSelector currentMode={controlMode} onModeChange={setControlMode} />

            {/* Presets */}
            <PresetSelector
              presets={presets}
              selectedPreset={selectedPreset}
              onPresetChange={setSelectedPreset}
            />

            {/* Applied Values */}
            <section className="grid grid-cols-2 gap-4">
              <AppliedValue
                title="TDS Applied"
                value={`${selectedPreset.tdsMin} - ${selectedPreset.tdsMax}`}
              />
              <AppliedValue
                title="pH Applied"
                value={`${selectedPreset.phMin} - ${selectedPreset.phMax}`}
              />
            </section>

            {/* Manual PPM Config */}
            <ManualPPMConfig config={manualConfig} onConfigChange={setManualConfig} />
          </div>

          {/* Right Column - Charts */}
          <div className="space-y-6">
            <SensorChart data={historicalData} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative bg-black/5 backdrop-blur mt-12 py-6 text-center text-sm text-gray-600 border-t border-gray-200">
        <p className="font-mono">HYDROPONIC IoT MONITORING SYSTEM © 2026</p>
      </footer>
    </div>
  );
}