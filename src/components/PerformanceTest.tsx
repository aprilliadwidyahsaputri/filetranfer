import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { TestResults } from '@/types/performance';
import { performSequentialAccess, performIndexedAccess, performRandomAccess } from '@/utils/fileAnalysis';
import { Play, Pause, RotateCcw, CheckCircle, Clock, Zap } from 'lucide-react';

interface PerformanceTestProps {
  file: File;
  onTestComplete: (results: TestResults[]) => void;
  onTestStart: () => void;
}

export default function PerformanceTest({ file, onTestComplete, onTestStart }: PerformanceTestProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentTest, setCurrentTest] = useState<string>('');
  const [progress, setProgress] = useState(0);
  const [completedTests, setCompletedTests] = useState<string[]>([]);

  const tests = [
    { name: 'Sequential Access', key: 'sequential', icon: <Play className="w-4 h-4" />, color: 'blue' },
    { name: 'Indexed Access', key: 'indexed', icon: <Zap className="w-4 h-4" />, color: 'purple' },
    { name: 'Random Access', key: 'random', icon: <RotateCcw className="w-4 h-4" />, color: 'red' }
  ];

  const runTests = async () => {
    setIsRunning(true);
    setProgress(0);
    setCompletedTests([]);
    setCurrentTest('');
    onTestStart();

    const results: TestResults[] = [];

    try {
      // Sequential Access Test
      setCurrentTest('Sequential Access');
      setProgress(10);
      const sequentialResult = await performSequentialAccess(file);
      results.push(sequentialResult);
      setCompletedTests(['sequential']);
      setProgress(33);

      // Small delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));

      // Indexed Access Test
      setCurrentTest('Indexed Access');
      setProgress(40);
      const indexedResult = await performIndexedAccess(file);
      results.push(indexedResult);
      setCompletedTests(['sequential', 'indexed']);
      setProgress(66);

      // Small delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));

      // Random Access Test
      setCurrentTest('Random Access');
      setProgress(70);
      const randomResult = await performRandomAccess(file);
      results.push(randomResult);
      setCompletedTests(['sequential', 'indexed', 'random']);
      setProgress(100);

      // Final delay before completion
      await new Promise(resolve => setTimeout(resolve, 500));

      onTestComplete(results);
    } catch (error) {
      console.error('Test failed:', error);
    } finally {
      setIsRunning(false);
      setCurrentTest('');
    }
  };

  const getTestStatus = (testKey: string) => {
    if (completedTests.includes(testKey)) return 'completed';
    if (currentTest.toLowerCase().includes(testKey)) return 'running';
    return 'pending';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'running':
        return <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700';
      case 'running':
        return 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 border-blue-300 dark:border-blue-700';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Test Control */}
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <Button
          onClick={runTests}
          disabled={isRunning}
          className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          size="lg"
        >
          {isRunning ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Menjalankan Test...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Mulai Performance Test
            </>
          )}
        </Button>

        {isRunning && (
          <div className="flex-1 space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600 dark:text-slate-400">Progress</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </div>

      {/* Test Status */}
      {(isRunning || completedTests.length > 0) && (
        <div className="space-y-3">
          <h4 className="font-semibold text-slate-800 dark:text-slate-200">Status Test:</h4>
          <div className="grid gap-3">
            {tests.map((test) => {
              const status = getTestStatus(test.key);
              return (
                <div
                  key={test.key}
                  className="flex items-center justify-between p-4 rounded-xl border bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    {getStatusIcon(status)}
                    <div>
                      <p className="font-medium text-slate-800 dark:text-slate-200">{test.name}</p>
                      {status === 'running' && (
                        <p className="text-sm text-blue-600 dark:text-blue-400">Sedang dijalankan...</p>
                      )}
                      {status === 'completed' && (
                        <p className="text-sm text-green-600 dark:text-green-400">Selesai</p>
                      )}
                    </div>
                  </div>
                  <Badge variant="outline" className={getStatusColor(status)}>
                    {status === 'completed' && 'Selesai'}
                    {status === 'running' && 'Berjalan'}
                    {status === 'pending' && 'Menunggu'}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Current Test Info */}
      {currentTest && (
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <div>
              <p className="font-semibold text-blue-800 dark:text-blue-200">
                Sedang menjalankan: {currentTest}
              </p>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                Menganalisis performa akses file...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* File Info */}
      <div className="text-sm text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg">
        <p><strong>File:</strong> {file.name}</p>
        <p><strong>Ukuran:</strong> {(file.size / 1024 / 1024).toFixed(2)} MB</p>
        <p><strong>Tipe:</strong> {file.type || 'Unknown'}</p>
      </div>
    </div>
  );
}