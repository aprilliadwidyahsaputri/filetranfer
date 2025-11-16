import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import FileUpload from "@/components/fileUpload";
import PerformanceTest from "@/components/PerformanceTest";
import ResultsTable from "@/components/ResultsTable";
import PerformanceChart from "@/components/PerformanceChart";
import { TestResults } from "@/types/performance";
import { Upload, Activity, BarChart3, Zap } from "lucide-react";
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
      
      {/* 🔹 NAVBAR */}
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
          <Link to="/home" className="hover:text-blue-600">
            Upload
          </Link>
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>
        </div>

        {/* Login Buttons */}
        <div className="flex items-center gap-3">
          <button className="text-slate-600 dark:text-slate-200 hover:text-blue-600 text-sm">
            Log in
          </button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-full shadow-md transition-all">
            Sign up
          </button>
        </div>
      </nav>

      {/* 🔹 HERO SECTION */}
      <section className="py-20 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Kiri (Teks) */}
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              All-in-one File Access  <br /> Performance Analyzer
            </h1>

            <p className="text-gray-700 mt-6 leading-relaxed">
              Our system is your go-to tool for measuring file access performance  making it easy to test how long it takes to read data using <strong>sequential, indexed, and random </strong>file methods with high accuracy.
            </p>

            <p className="text-gray-700 mt-4 leading-relaxed">
              But it doesn’t stop there. With automated analysis and visualization, you can instantly compare the speed and efficiency of each access method no manual calculations required.
            </p>
          </div>

          {/* Kanan (Gambar + Dekorasi) */}
          <div className="relative flex justify-center">
            <div className="absolute -top-10 left-12 w-32 h-32 bg-yellow-300 rounded-full opacity-70 blur-2xl"></div>
            <div className="absolute top-16 right-10 w-40 h-40 bg-teal-200 rounded-full opacity-60 blur-3xl"></div>
            <img
              src="public/Screenshot_2025-11-03_192615-removebg-preview.png"
              alt="AI Hand"
              className="relative z-10 w-80 h-auto"
            />
          </div>
        </div>
      </section>

      {/* 🔹 HOW IT WORKS SECTION */}
      <section className="py-24 px-8">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-200 mb-4">
              Cara Kerja
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Proses analisis yang sederhana dan cepat
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "1",
                title: "Upload File",
                description:
                  "Pilih file yang ingin dianalisis performanya",
              },
              {
                step: "2",
                title: "Analisis Otomatis",
                description:
                  "Sistem akan menguji 3 metode akses berbeda",
              },
              {
                step: "3",
                title: "Lihat Hasil",
                description:
                  "Dapatkan laporan lengkap dengan visualisasi",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-xl font-bold shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 FOOTER */}
      <footer className="py-8 border-t border-slate-200 dark:border-slate-700 bg-white/30 dark:bg-slate-800/30 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                FileAnalyzer
              </span>
            </div>

            <div className="text-sm text-slate-600 dark:text-slate-400">
              © Universitas Budi Luhur.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
