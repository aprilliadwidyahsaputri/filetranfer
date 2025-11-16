export interface FileInfo {
  name: string;
  size: number;
  type: string;
  file: File;
}

export interface PerformanceResult {
  method: 'Sequential' | 'Indexed' | 'Random';
  duration: number;
  throughput: number;
  accessPattern: string;
}

export interface TestResults {
  throughput: number;
  duration: number;
  fileName: string;
  fileSize: number;
  results: PerformanceResult[];
  timestamp: Date;
  method: string;
  time: number;
}
export interface ResultsTableProps {
  results: TestResults;  // kumpulan hasil uji performa
}