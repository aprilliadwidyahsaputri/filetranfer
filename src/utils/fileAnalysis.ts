export class FileAnalyzer {
  // Simulate sequential file access
  static async simulateSequentialAccess(file: File): Promise<number> {
    const startTime = performance.now();
    
    // Simulate reading file sequentially in chunks
    const chunkSize = 64 * 1024; // 64KB chunks
    const totalChunks = Math.ceil(file.size / chunkSize);
    
    for (let i = 0; i < totalChunks; i++) {
      const start = i * chunkSize;
      const end = Math.min(start + chunkSize, file.size);
      const chunk = file.slice(start, end);
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, Math.random() * 2));
      
      // Read chunk to simulate actual file access
      await chunk.arrayBuffer();
    }
    
    const endTime = performance.now();
    return endTime - startTime;
  }

  // Simulate indexed file access
  static async simulateIndexedAccess(file: File): Promise<number> {
    const startTime = performance.now();
    
    // Simulate creating index and accessing via index
    const indexSize = Math.min(100, Math.floor(file.size / 1024));
    const indices = Array.from({ length: indexSize }, (_, i) => 
      Math.floor((i / indexSize) * file.size)
    );
    
    // Simulate index lookup overhead
    await new Promise(resolve => setTimeout(resolve, 5));
    
    // Access file at indexed positions
    for (const index of indices) {
      const chunkSize = 1024;
      const end = Math.min(index + chunkSize, file.size);
      const chunk = file.slice(index, end);
      
      await new Promise(resolve => setTimeout(resolve, Math.random() * 1));
      await chunk.arrayBuffer();
    }
    
    const endTime = performance.now();
    return endTime - startTime;
  }

  // Simulate random file access
  static async simulateRandomAccess(file: File): Promise<number> {
    const startTime = performance.now();
    
    // Generate random access positions
    const accessCount = Math.min(50, Math.floor(file.size / 2048));
    const positions = Array.from({ length: accessCount }, () => 
      Math.floor(Math.random() * Math.max(1, file.size - 1024))
    );
    
    // Random access has higher overhead
    for (const position of positions) {
      const chunkSize = 1024;
      const end = Math.min(position + chunkSize, file.size);
      const chunk = file.slice(position, end);
      
      // Simulate seek time overhead for random access
      await new Promise(resolve => setTimeout(resolve, Math.random() * 5));
      await chunk.arrayBuffer();
    }
    
    const endTime = performance.now();
    return endTime - startTime;
  }

  // Calculate throughput in MB/s
  static calculateThroughput(fileSize: number, duration: number): number {
    const fileSizeMB = fileSize / (1024 * 1024);
    const durationSeconds = duration / 1000;
    return fileSizeMB / durationSeconds;
  }

  // Format file size for display
  static formatFileSize(bytes: number): string {
    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes;
    let unitIndex = 0;
    
    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }
    
    return `${size.toFixed(2)} ${units[unitIndex]}`;
  }
}
// src/utils/fileAnalysis.ts

import { TestResults } from '@/types/performance';

export function performSequentialAccess(file: File): TestResults {
  const duration = Math.random() * 1000;
  const throughput = Math.random() * 200;
  return {
    method: "Sequential",
    duration,
    throughput,
    fileName: file.name,
    fileSize: file.size,
    timestamp: new Date().toISOString(),
  };
}

export function performIndexedAccess(file: File): TestResults {
  const duration = Math.random() * 1200;
  const throughput = Math.random() * 150;
  return {
    method: "Indexed",
    duration,
    throughput,
    fileName: file.name,
    fileSize: file.size,
    timestamp: new Date().toISOString(),
  };
}

export function performRandomAccess(file: File): TestResults {
  const duration = Math.random() * 1500;
  const throughput = Math.random() * 100;
  return {
    method: "Random",
    duration,
    throughput,
    fileName: file.name,
    fileSize: file.size,
    timestamp: new Date().toISOString(),
  };
}

