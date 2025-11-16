File Transfer Performance Analysis Website - MVP Todo
Core Features to Implement:
File Upload Component - Allow users to upload files
Performance Testing Module - Simulate different file access patterns:
Sequential file access
Indexed file access
Random file access
Results Display - Show timing results in a table
Performance Chart - Visual graph comparing the three access methods
Main Dashboard - Integrate all components
Files to Create:
src/pages/Index.tsx - Main dashboard page
src/components/FileUpload.tsx - File upload component
src/components/PerformanceTest.tsx - Performance testing logic
src/components/ResultsTable.tsx - Display results in table format
src/components/PerformanceChart.tsx - Chart visualization
src/types/performance.ts - TypeScript types for performance data
src/utils/fileAnalysis.ts - File analysis utilities
Implementation Strategy:
Use React with TypeScript
Utilize shadcn/ui components for UI
Use Recharts for data visualization
Simulate file access patterns with JavaScript
Store results in component state
Responsive design for mobile and desktop