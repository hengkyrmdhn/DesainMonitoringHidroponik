import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { SensorData } from '../types/hydroponic';
import { format } from 'date-fns';
import { BarChart2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface SensorChartProps {
  data: SensorData[];
}

const SENSOR_COLORS = {
  ph:      '#10b981',
  temp:    '#f59e0b',
  hum:     '#38bdf8',
  tds:     '#a78bfa',
  water:   '#06b6d4',
};

export function SensorChart({ data }: SensorChartProps) {
  const { theme } = useTheme();

  const formattedData = data.map((item) => ({
    time: format(new Date(item.timestamp), 'HH:mm'),
    pH:                Number(item.ph.toFixed(2)),
    'Temp (°C)':       Number(item.temperature.toFixed(1)),
    'Humidity (%)':    Number(item.humidity.toFixed(1)),
    'TDS (ppm)':       Number(item.tds.toFixed(0)),
    'Water Level (%)': Number(item.waterLevel.toFixed(0)),
  }));

  const axisStyle = { fontFamily: "'Orbitron', monospace", fontSize: 9, fill: theme.chartAxisFill };

  const makeTooltip = (borderColor: string) => ({
    contentStyle: {
      backgroundColor: theme.chartTooltipBg,
      border: `1px solid ${borderColor}`,
      borderRadius: '12px',
      fontFamily: "'Orbitron', monospace",
      fontSize: '11px',
      boxShadow: `0 8px 24px rgba(0,0,0,0.4), 0 0 16px ${borderColor}30`,
    },
    labelStyle: { color: borderColor },
    itemStyle: { color: theme.textSecondary },
  });

  const chartBox = (borderColor: string, children: React.ReactNode) => (
    <div
      className="w-full h-72 rounded-xl p-4"
      style={{ background: theme.chartBg, border: `1px solid ${borderColor}` }}
    >
      {children}
    </div>
  );

  const axisProps = {
    axisLine: { stroke: theme.chartAxisStroke },
    tickLine: false as const,
  };

  const triggerCls = [
    'data-[state=active]:bg-emerald-500/20',
    'data-[state=active]:text-emerald-400',
    'data-[state=active]:border-b-2',
    'data-[state=active]:border-emerald-400',
    'text-emerald-800',
    'font-bold',
    'transition-all duration-200',
    'rounded-none',
    'border-b-2',
    'border-transparent',
  ].join(' ');

  const tabs = [
    { value: 'all',      label: 'ALL'  },
    { value: 'ph',       label: 'pH'   },
    { value: 'temp',     label: 'TEMP' },
    { value: 'humidity', label: 'HUM'  },
    { value: 'tds',      label: 'TDS'  },
    { value: 'water',    label: 'H₂O'  },
  ];

  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-500"
      style={{
        background: theme.cardBg,
        border: `1px solid ${theme.cardBorder}`,
        boxShadow: theme.cardShadow,
      }}
    >
      {/* Chart header */}
      <div
        className="flex items-center gap-3 px-5 py-4"
        style={{ borderBottom: `1px solid ${theme.chartHeaderBorder}` }}
      >
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: theme.btnBg }}>
          <BarChart2 style={{ color: theme.textPrimary, width: 18, height: 18 }} />
        </div>
        <div>
          <h3
            className="text-sm font-bold uppercase tracking-widest"
            style={{ fontFamily: "'Orbitron', monospace", letterSpacing: '0.15em', color: theme.textPrimary }}
          >
            Sensor History
          </h3>
          <p className="text-xs" style={{ fontFamily: "'Rajdhani', sans-serif", color: theme.textDim }}>
            Real-time data trend — last {data.length} readings
          </p>
        </div>
        <div
          className="ml-auto flex items-center gap-1.5 px-3 py-1 rounded-full"
          style={{ background: theme.btnBg, border: `1px solid ${theme.btnBorder}` }}
        >
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: theme.textPrimary }} />
          <span className="text-xs" style={{ color: theme.textDim, fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.05em' }}>LIVE</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="p-5">
        <Tabs defaultValue="all" className="w-full">
          <div
            className="mb-5 rounded-xl overflow-hidden"
            style={{ background: theme.chartTabBg, border: `1px solid ${theme.chartTabBorder}` }}
          >
            <TabsList className="w-full grid grid-cols-6 bg-transparent rounded-none p-0 h-auto">
              {tabs.map(({ value, label }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className={triggerCls}
                  style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.6rem', letterSpacing: '0.05em', padding: '0.6rem 0.25rem' }}
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* ALL */}
          <TabsContent value="all" className="mt-0">
            {chartBox(theme.chartBorder,
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.chartGridStroke} />
                  <XAxis dataKey="time" tick={axisStyle} {...axisProps} />
                  <YAxis tick={axisStyle} {...axisProps} />
                  <Tooltip {...makeTooltip(SENSOR_COLORS.ph)} />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 9, color: theme.chartLegendColor }} />
                  {Object.entries({ pH: SENSOR_COLORS.ph, 'Temp (°C)': SENSOR_COLORS.temp, 'Humidity (%)': SENSOR_COLORS.hum, 'TDS (ppm)': SENSOR_COLORS.tds, 'Water Level (%)': SENSOR_COLORS.water }).map(([key, color]) => (
                    <Line key={key} type="monotone" dataKey={key} stroke={color} strokeWidth={2} dot={false} activeDot={{ r: 4, fill: color }} />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            )}
          </TabsContent>

          {/* pH */}
          <TabsContent value="ph" className="mt-0">
            {chartBox(`${SENSOR_COLORS.ph}40`,
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={`${SENSOR_COLORS.ph}18`} />
                  <XAxis dataKey="time" tick={{ ...axisStyle, fill: `${SENSOR_COLORS.ph}70` }} {...axisProps} />
                  <YAxis domain={[5, 7]} tick={{ ...axisStyle, fill: `${SENSOR_COLORS.ph}70` }} {...axisProps} />
                  <Tooltip {...makeTooltip(SENSOR_COLORS.ph)} />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 9, color: `${SENSOR_COLORS.ph}AA` }} />
                  <Line type="monotone" dataKey="pH" stroke={SENSOR_COLORS.ph} strokeWidth={3} dot={false} activeDot={{ r: 5, fill: SENSOR_COLORS.ph, stroke: '#6ee7b7', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </TabsContent>

          {/* Temp */}
          <TabsContent value="temp" className="mt-0">
            {chartBox(`${SENSOR_COLORS.temp}40`,
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={`${SENSOR_COLORS.temp}18`} />
                  <XAxis dataKey="time" tick={{ ...axisStyle, fill: `${SENSOR_COLORS.temp}70` }} {...axisProps} />
                  <YAxis domain={[20, 30]} tick={{ ...axisStyle, fill: `${SENSOR_COLORS.temp}70` }} {...axisProps} />
                  <Tooltip {...makeTooltip(SENSOR_COLORS.temp)} />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 9, color: `${SENSOR_COLORS.temp}AA` }} />
                  <Line type="monotone" dataKey="Temp (°C)" stroke={SENSOR_COLORS.temp} strokeWidth={3} dot={false} activeDot={{ r: 5, fill: SENSOR_COLORS.temp, stroke: '#fcd34d', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </TabsContent>

          {/* Humidity */}
          <TabsContent value="humidity" className="mt-0">
            {chartBox(`${SENSOR_COLORS.hum}40`,
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={`${SENSOR_COLORS.hum}18`} />
                  <XAxis dataKey="time" tick={{ ...axisStyle, fill: `${SENSOR_COLORS.hum}70` }} {...axisProps} />
                  <YAxis domain={[50, 90]} tick={{ ...axisStyle, fill: `${SENSOR_COLORS.hum}70` }} {...axisProps} />
                  <Tooltip {...makeTooltip(SENSOR_COLORS.hum)} />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 9, color: `${SENSOR_COLORS.hum}AA` }} />
                  <Line type="monotone" dataKey="Humidity (%)" stroke={SENSOR_COLORS.hum} strokeWidth={3} dot={false} activeDot={{ r: 5, fill: SENSOR_COLORS.hum, stroke: '#7dd3fc', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </TabsContent>

          {/* TDS */}
          <TabsContent value="tds" className="mt-0">
            {chartBox(`${SENSOR_COLORS.tds}40`,
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={`${SENSOR_COLORS.tds}18`} />
                  <XAxis dataKey="time" tick={{ ...axisStyle, fill: `${SENSOR_COLORS.tds}70` }} {...axisProps} />
                  <YAxis domain={[300, 600]} tick={{ ...axisStyle, fill: `${SENSOR_COLORS.tds}70` }} {...axisProps} />
                  <Tooltip {...makeTooltip(SENSOR_COLORS.tds)} />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 9, color: `${SENSOR_COLORS.tds}AA` }} />
                  <Line type="monotone" dataKey="TDS (ppm)" stroke={SENSOR_COLORS.tds} strokeWidth={3} dot={false} activeDot={{ r: 5, fill: SENSOR_COLORS.tds, stroke: '#c4b5fd', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </TabsContent>

          {/* Water Level */}
          <TabsContent value="water" className="mt-0">
            {chartBox(`${SENSOR_COLORS.water}40`,
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={`${SENSOR_COLORS.water}18`} />
                  <XAxis dataKey="time" tick={{ ...axisStyle, fill: `${SENSOR_COLORS.water}70` }} {...axisProps} />
                  <YAxis domain={[0, 100]} tick={{ ...axisStyle, fill: `${SENSOR_COLORS.water}70` }} {...axisProps} />
                  <Tooltip {...makeTooltip(SENSOR_COLORS.water)} />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 9, color: `${SENSOR_COLORS.water}AA` }} />
                  <Line type="monotone" dataKey="Water Level (%)" stroke={SENSOR_COLORS.water} strokeWidth={3} dot={false} activeDot={{ r: 5, fill: SENSOR_COLORS.water, stroke: '#67e8f9', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}