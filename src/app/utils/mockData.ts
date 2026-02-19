import { SensorData, Preset } from '../types/hydroponic';

// Mock realtime sensor data generator
export const generateMockSensorData = (): SensorData => {
  return {
    id: Math.random().toString(36).substr(2, 9),
    timestamp: new Date(),
    ph: 5.8 + Math.random() * 0.7, // 5.8 - 6.5
    temperature: 22 + Math.random() * 6, // 22°C - 28°C
    humidity: 60 + Math.random() * 20, // 60% - 80%
    tds: 350 + Math.random() * 200, // 350 - 550 ppm
    waterLevel: 40 + Math.random() * 40, // 40% - 80%
  };
};

// Generate historical data for charts
export const generateHistoricalData = (hours: number = 24): SensorData[] => {
  const data: SensorData[] = [];
  const now = new Date();
  
  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      id: Math.random().toString(36).substr(2, 9),
      timestamp,
      ph: 5.8 + Math.random() * 0.7,
      temperature: 22 + Math.random() * 6,
      humidity: 60 + Math.random() * 20,
      tds: 350 + Math.random() * 200,
      waterLevel: 40 + Math.random() * 40,
    });
  }
  
  return data;
};

// Preset data
export const presets: Preset[] = [
  {
    id: '1',
    name: 'Lettuce',
    phMin: 5.8,
    phMax: 6.5,
    tdsMin: 350,
    tdsMax: 550,
  },
  {
    id: '2',
    name: 'Tomato',
    phMin: 5.5,
    phMax: 6.5,
    tdsMin: 800,
    tdsMax: 1200,
  },
  {
    id: '3',
    name: 'Cucumber',
    phMin: 5.5,
    phMax: 6.0,
    tdsMin: 700,
    tdsMax: 1000,
  },
  {
    id: '4',
    name: 'Spinach',
    phMin: 6.0,
    phMax: 7.0,
    tdsMin: 560,
    tdsMax: 840,
  },
  {
    id: '5',
    name: 'Strawberry',
    phMin: 5.5,
    phMax: 6.5,
    tdsMin: 560,
    tdsMax: 840,
  },
];
