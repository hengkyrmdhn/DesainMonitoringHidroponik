// Types for Hydroponic IoT Monitoring System

export interface SensorData {
  id: string;
  timestamp: Date;
  ph: number;
  temperature: number;
  humidity: number;
  tds: number;
  waterLevel: number;
}

export interface PumpStatus {
  nutritionA: boolean;
  nutritionB: boolean;
  phPumpUp: boolean;
  phPumpDown: boolean;
}

export type ControlMode = 'Auto' | 'Manual';

export interface Preset {
  id: string;
  name: string;
  phMin: number;
  phMax: number;
  tdsMin: number;
  tdsMax: number;
}

export interface ManualConfig {
  minPPM: number;
  maxPPM: number;
}
