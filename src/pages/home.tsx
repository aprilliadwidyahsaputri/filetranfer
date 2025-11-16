import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import FileUpload from '@/components/fileUpload';
import PerformanceTest from '@/components/PerformanceTest';
import ResultsTable from '@/components/ResultsTable';
import PerformanceChart from '@/components/PerformanceChart';
import { TestResults } from '@/types/performance';
import { Upload, Activity, BarChart3, Zap } from 'lucide-react';
import { Link } from "react-router-dom";



export default function Index() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [testResults, setTestResults] = useState<TestResults[]>([]);
  const [isTestRunning, setIsTestRunning] = useState(false);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setTestResults([]);
  };

  const handleTestComplete = (results: TestResults[]) => {
    setTestResults(results);
    setIsTestRunning(false);
  };

  const handleTestStart = () => {
    setIsTestRunning(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* 🔹 Top Navbar */}
  <nav className="flex justify-between items-center px-8 py-4 bg-white/70 dark:bg-slate-800/80 backdrop-blur-md shadow-md border-b border-slate-200 dark:border-slate-700">
{/* Logo */}
<div className="flex items-center gap-2">
  <img 
    src="https://public-frontend-cos.metadl.com/mgx/img/favicon.png" 
    alt="logo" 
    className="w-6 h-6"
  />
  <span className="font-bold text-slate-800 dark:text-slate-100 text-lg">
    FileTransfer
  </span>
</div>

{/* Menu */}
<div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700 dark:text-slate-300">
  <Link to="/home" className="hover:text-blue-600">Upload</Link>
  <Link to="/" className="hover:text-blue-600">Home</Link>
  
</div>

    {/* Login Buttons */}
    <div className="flex items-center gap-3">
      <button className="text-slate-600 dark:text-slate-200 hover:text-blue-600 text-sm">Log in</button>
      <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-full shadow-md transition-all">
        Sign up
      </button>
    </div>
  </nav>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 backdrop-blur-3xl"></div>
        <div className="relative container mx-auto px-6 py-12">
          <div className="text-center space-y-6 mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full border border-blue-200 dark:border-slate-700 shadow-lg">
              <Zap className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Analisis Performa File Transfer</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-800 dark:from-white dark:via-blue-200 dark:to-indigo-200 bg-clip-text text-transparent leading-tight">
              Performance Analyzer
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Bandingkan performa akses file dengan tiga metode berbeda: Sequential, Indexed, dan Random Access
            </p>
          </div>
        {/* Main Content - Card di Tengah Atas */}
        <div className="flex items-start justify-center min-h-screen bg-transparent pt-20">
          <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white dark:bg-slate-800 backdrop-blur-sm shadow-xl w-full max-w-md mx-4">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg shadow-lg">
                  <Upload className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-slate-800 dark:text-slate-200">Upload File</CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-400">
                    Pilih file untuk dianalisis performanya
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <FileUpload onFileSelect={handleFileSelect} />
              {selectedFile && (
                <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-green-800 dark:text-green-200 truncate">
                        {selectedFile.name}
                      </p>
                      <p className="text-sm text-green-600 dark:text-green-400">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700"
                    >
                      Siap
                    </Badge>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
              {/* Performance Test Card */}
              {selectedFile && (
                <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-xl">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg">
                        <Activity className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-slate-800 dark:text-slate-200">Performance Test</CardTitle>
                        <CardDescription className="text-slate-600 dark:text-slate-400">
                          Jalankan analisis performa file transfer
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <PerformanceTest
                      file={selectedFile}
                      onTestComplete={handleTestComplete}
                      onTestStart={handleTestStart}
                    />
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column - Results */}
            <div className="lg:col-span-7 space-y-6">
              {testResults.length > 0 && (
                <>
                  {/* Chart Card */}
                  <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-xl">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-lg">
                          <BarChart3 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-slate-800 dark:text-slate-200">Visualisasi Performa</CardTitle>
                          <CardDescription className="text-slate-600 dark:text-slate-400">
                            Perbandingan grafik hasil analisis
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <PerformanceChart results={testResults} />
                    </CardContent>
                  </Card>

                  <Separator className="my-8 bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent" />

                  {/* Results Table Card */}
                  <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-xl">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-slate-800 dark:text-slate-200">Detail Hasil Analisis</CardTitle>
                      <CardDescription className="text-slate-600 dark:text-slate-400">
                        Data lengkap performa setiap metode akses
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResultsTable results={testResults} />
                    </CardContent>
                  </Card>
                </>
              )}

              {testResults.length === 0 && !isTestRunning && selectedFile && (
                <Card className="border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/50">
                  <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 rounded-full flex items-center justify-center mb-4">
                      <BarChart3 className="w-8 h-8 text-slate-500 dark:text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Siap untuk Analisis
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400">
                      Klik tombol "Mulai Test" untuk memulai analisis performa
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
  );
}