import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { SensorData } from '../types/hydroponic';
import { format } from 'date-fns';

interface SensorChartProps {
  data: SensorData[];
}

export function SensorChart({ data }: SensorChartProps) {
  const formattedData = data.map((item) => ({
    time: format(new Date(item.timestamp), 'HH:mm'),
    pH: Number(item.ph.toFixed(2)),
    'Temp (°C)': Number(item.temperature.toFixed(1)),
    'Humidity (%)': Number(item.humidity.toFixed(1)),
    'TDS (ppm)': Number(item.tds.toFixed(0)),
    'Water Level (%)': Number(item.waterLevel.toFixed(0)),
  }));

  return (
    <div className="relative">
      {/* 3D Shadow Layers */}
      <div className="absolute inset-0 bg-gray-900 rounded-xl transform translate-x-1 translate-y-1"></div>
      <div className="absolute inset-0 bg-gray-700 rounded-xl transform translate-x-0.5 translate-y-0.5"></div>
      
      <Card className="relative p-5 bg-white border-2 border-gray-900 rounded-xl shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
          <h3 className="text-lg font-bold text-black uppercase tracking-wide font-mono">Sensor History</h3>
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full grid grid-cols-6 mb-4 bg-black border-2 border-gray-900 p-1">
            <TabsTrigger 
              value="all" 
              className="data-[state=active]:bg-white data-[state=active]:text-black text-gray-400 font-mono font-bold"
            >
              ALL
            </TabsTrigger>
            <TabsTrigger 
              value="ph"
              className="data-[state=active]:bg-white data-[state=active]:text-black text-gray-400 font-mono font-bold"
            >
              pH
            </TabsTrigger>
            <TabsTrigger 
              value="temp"
              className="data-[state=active]:bg-white data-[state=active]:text-black text-gray-400 font-mono font-bold"
            >
              TEMP
            </TabsTrigger>
            <TabsTrigger 
              value="humidity"
              className="data-[state=active]:bg-white data-[state=active]:text-black text-gray-400 font-mono font-bold"
            >
              HUM
            </TabsTrigger>
            <TabsTrigger 
              value="tds"
              className="data-[state=active]:bg-white data-[state=active]:text-black text-gray-400 font-mono font-bold"
            >
              TDS
            </TabsTrigger>
            <TabsTrigger 
              value="water"
              className="data-[state=active]:bg-white data-[state=active]:text-black text-gray-400 font-mono font-bold"
            >
              H2O
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <div className="w-full h-[300px] bg-black rounded-lg p-4 border-2 border-gray-900">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="time" stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <YAxis stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#000', 
                      border: '2px solid #666',
                      borderRadius: '8px',
                      fontFamily: "'Orbitron', monospace"
                    }}
                    labelStyle={{ color: '#22c55e' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Line type="monotone" dataKey="pH" stroke="#22c55e" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Temp (°C)" stroke="#f59e0b" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Humidity (%)" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="TDS (ppm)" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Water Level (%)" stroke="#06b6d4" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="ph" className="mt-0">
            <div className="w-full h-[300px] bg-black rounded-lg p-4 border-2 border-gray-900">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="time" stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <YAxis domain={[5, 7]} stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#000', 
                      border: '2px solid #22c55e',
                      borderRadius: '8px',
                      fontFamily: "'Orbitron', monospace"
                    }}
                    labelStyle={{ color: '#22c55e' }}
                    itemStyle={{ color: '#22c55e' }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Line type="monotone" dataKey="pH" stroke="#22c55e" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="temp" className="mt-0">
            <div className="w-full h-[300px] bg-black rounded-lg p-4 border-2 border-gray-900">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="time" stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <YAxis domain={[20, 30]} stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#000', 
                      border: '2px solid #f59e0b',
                      borderRadius: '8px',
                      fontFamily: "'Orbitron', monospace"
                    }}
                    labelStyle={{ color: '#f59e0b' }}
                    itemStyle={{ color: '#f59e0b' }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Line type="monotone" dataKey="Temp (°C)" stroke="#f59e0b" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="humidity" className="mt-0">
            <div className="w-full h-[300px] bg-black rounded-lg p-4 border-2 border-gray-900">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="time" stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <YAxis domain={[50, 90]} stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#000', 
                      border: '2px solid #3b82f6',
                      borderRadius: '8px',
                      fontFamily: "'Orbitron', monospace"
                    }}
                    labelStyle={{ color: '#3b82f6' }}
                    itemStyle={{ color: '#3b82f6' }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Line type="monotone" dataKey="Humidity (%)" stroke="#3b82f6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="tds" className="mt-0">
            <div className="w-full h-[300px] bg-black rounded-lg p-4 border-2 border-gray-900">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="time" stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <YAxis domain={[300, 600]} stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#000', 
                      border: '2px solid #8b5cf6',
                      borderRadius: '8px',
                      fontFamily: "'Orbitron', monospace"
                    }}
                    labelStyle={{ color: '#8b5cf6' }}
                    itemStyle={{ color: '#8b5cf6' }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Line type="monotone" dataKey="TDS (ppm)" stroke="#8b5cf6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="water" className="mt-0">
            <div className="w-full h-[300px] bg-black rounded-lg p-4 border-2 border-gray-900">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="time" stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <YAxis domain={[0, 100]} stroke="#666" style={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#000', 
                      border: '2px solid #06b6d4',
                      borderRadius: '8px',
                      fontFamily: "'Orbitron', monospace"
                    }}
                    labelStyle={{ color: '#06b6d4' }}
                    itemStyle={{ color: '#06b6d4' }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "'Orbitron', monospace", fontSize: 10 }} />
                  <Line type="monotone" dataKey="Water Level (%)" stroke="#06b6d4" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}