import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TestResults } from '@/types/performance';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PerformanceChartProps {
  results: TestResults[];
}

interface ChartData {
  method: string;
  duration: number;
  throughput: number;
  index: number;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: ChartData;
  }>;
  label?: string;
}

export default function PerformanceChart({ results }: PerformanceChartProps) {
  const chartData: ChartData[] = results.map((result, index) => ({
    method: result.method,
    duration: result.duration,
    throughput: result.throughput,
    index
  }));

  const colors = [
    { primary: '#3B82F6', secondary: '#93C5FD', gradient: 'from-blue-500 to-blue-600' },
    { primary: '#8B5CF6', secondary: '#C4B5FD', gradient: 'from-purple-500 to-purple-600' },
    { primary: '#EF4444', secondary: '#FCA5A5', gradient: 'from-red-500 to-red-600' }
  ];

  const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <Card className="border-0 shadow-2xl bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="space-y-2">
              <Badge variant="outline" className="mb-2">
                {label}
              </Badge>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-600 dark:text-slate-400">Durasi</p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {data.duration.toFixed(2)} ms
                  </p>
                </div>
                <div>
                  <p className="text-slate-600 dark:text-slate-400">Throughput</p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {data.throughput.toFixed(2)} MB/s
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Duration Chart */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          Durasi Akses (ms)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                {colors.map((color, index) => (
                  <linearGradient key={index} id={`durationGradient${index}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color.primary} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={color.primary} stopOpacity={0.6} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
              <XAxis 
                dataKey="method" 
                tick={{ fill: '#64748B', fontSize: 12 }}
                tickLine={{ stroke: '#CBD5E1' }}
              />
              <YAxis 
                tick={{ fill: '#64748B', fontSize: 12 }}
                tickLine={{ stroke: '#CBD5E1' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="duration" radius={[8, 8, 0, 0]} strokeWidth={2}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#durationGradient${index})`} stroke={colors[index].primary} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Throughput Chart */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
          Throughput (MB/s)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                {colors.map((color, index) => (
                  <linearGradient key={index} id={`throughputGradient${index}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color.primary} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={color.primary} stopOpacity={0.6} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
              <XAxis 
                dataKey="method" 
                tick={{ fill: '#64748B', fontSize: 12 }}
                tickLine={{ stroke: '#CBD5E1' }}
              />
              <YAxis 
                tick={{ fill: '#64748B', fontSize: 12 }}
                tickLine={{ stroke: '#CBD5E1' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="throughput" radius={[8, 8, 0, 0]} strokeWidth={2}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#throughputGradient${index})`} stroke={colors[index].primary} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {results.map((result, index) => (
          <Card key={result.method} className="border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${colors[index].gradient}`}></div>
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">{result.method}</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Durasi:</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">{result.duration.toFixed(2)} ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Throughput:</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">{result.throughput.toFixed(2)} MB/s</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}