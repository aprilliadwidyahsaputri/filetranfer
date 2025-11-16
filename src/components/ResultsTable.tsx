import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { TestResults } from '@/types/performance';
import { Trophy, Clock, Zap, TrendingUp } from 'lucide-react';

interface ResultsTableProps {
  results: TestResults[];
}

export default function ResultsTable({ results }: ResultsTableProps) {
  // Find best performing method for each metric
  const fastestMethod = results.reduce((prev, current) => 
    prev.duration < current.duration ? prev : current
  );
  
  const highestThroughput = results.reduce((prev, current) => 
    prev.throughput > current.throughput ? prev : current
  );

  const getMethodIcon = (method: string) => {
    switch (method.toLowerCase()) {
      case 'sequential access':
        return <Clock className="w-4 h-4" />;
      case 'indexed access':
        return <Zap className="w-4 h-4" />;
      case 'random access':
        return <TrendingUp className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getPerformanceRating = (result: TestResults) => {
    const isFastest = result.method === fastestMethod.method;
    const hasHighestThroughput = result.method === highestThroughput.method;
    
    if (isFastest && hasHighestThroughput) {
      return { label: 'Excellent', color: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700' };
    } else if (isFastest || hasHighestThroughput) {
      return { label: 'Good', color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 border-blue-300 dark:border-blue-700' };
    } else {
      return { label: 'Average', color: 'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200 border-orange-300 dark:border-orange-700' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {results.map((result, index) => {
          const rating = getPerformanceRating(result);
          const isFastest = result.method === fastestMethod.method;
          const hasHighestThroughput = result.method === highestThroughput.method;
          
          return (
            <Card key={result.method} className="relative overflow-hidden border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              {(isFastest || hasHighestThroughput) && (
                <div className="absolute top-2 right-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                </div>
              )}
              
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg text-white">
                    {getMethodIcon(result.method)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">{result.method}</h3>
                    <Badge variant="outline" className={rating.color}>
                      {rating.label}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Durasi</span>
                    <div className="text-right">
                      <span className="font-bold text-lg text-slate-900 dark:text-slate-100">
                        {result.duration.toFixed(2)}
                      </span>
                      <span className="text-sm text-slate-500 dark:text-slate-400 ml-1">ms</span>
                      {isFastest && <Trophy className="w-4 h-4 text-yellow-500 inline ml-2" />}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Throughput</span>
                    <div className="text-right">
                      <span className="font-bold text-lg text-slate-900 dark:text-slate-100">
                        {result.throughput.toFixed(2)}
                      </span>
                      <span className="text-sm text-slate-500 dark:text-slate-400 ml-1">MB/s</span>
                      {hasHighestThroughput && <Trophy className="w-4 h-4 text-yellow-500 inline ml-2" />}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Ukuran File</span>
                    <div className="text-right">
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {result.fileSize.toFixed(2)}
                      </span>
                      <span className="text-sm text-slate-500 dark:text-slate-400 ml-1">Byte</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Detailed Table */}
      <Card className="border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-200 dark:border-slate-700">
                  <TableHead className="font-semibold text-slate-700 dark:text-slate-300">Metode Akses</TableHead>
                  <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-right">Durasi (ms)</TableHead>
                  <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-right">Throughput (MB/s)</TableHead>
                  <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-right">Ukuran File (MB)</TableHead>
                  <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-center">Rating</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.map((result) => {
                  const rating = getPerformanceRating(result);
                  const isFastest = result.method === fastestMethod.method;
                  const hasHighestThroughput = result.method === highestThroughput.method;
                  
                  return (
                    <TableRow key={result.method} className="border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          <div className="p-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded text-white">
                            {getMethodIcon(result.method)}
                          </div>
                          <span className="text-slate-900 dark:text-slate-100">{result.method}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span className="font-mono text-slate-900 dark:text-slate-100">
                            {result.duration.toFixed(2)}
                          </span>
                          {isFastest && <Trophy className="w-4 h-4 text-yellow-500" />}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span className="font-mono text-slate-900 dark:text-slate-100">
                            {result.throughput.toFixed(2)}
                          </span>
                          {hasHighestThroughput && <Trophy className="w-4 h-4 text-yellow-500" />}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="font-mono text-slate-900 dark:text-slate-100">
                          {result.fileSize.toFixed(2)}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline" className={rating.color}>
                          {rating.label}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-0 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <Trophy className="w-6 h-6 text-green-600" />
              <h3 className="font-semibold text-green-800 dark:text-green-200">Tercepat</h3>
            </div>
            <p className="text-2xl font-bold text-green-900 dark:text-green-100 mb-1">
              {fastestMethod.method}
            </p>
            <p className="text-sm text-green-700 dark:text-green-300">
              {fastestMethod.duration.toFixed(2)} ms
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-6 h-6 text-blue-600" />
              <h3 className="font-semibold text-blue-800 dark:text-blue-200">Throughput Tertinggi</h3>
            </div>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-1">
              {highestThroughput.method}
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              {highestThroughput.throughput.toFixed(2)} MB/s
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}