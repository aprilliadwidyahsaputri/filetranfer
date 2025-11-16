import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Upload, File, CheckCircle } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

export default function FileUpload({ onFileSelect }: FileUploadProps) {
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success'>('idle');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setUploadStatus('uploading');
      // Simulate upload delay for better UX
      setTimeout(() => {
        onFileSelect(acceptedFiles[0]);
        setUploadStatus('success');
        setTimeout(() => setUploadStatus('idle'), 2000);
      }, 500);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      '*/*': []
    },
    maxFiles: 1,
    multiple: false
  });

  const getDropzoneStyles = () => {
    if (isDragReject) return 'border-red-300 bg-red-50 dark:border-red-700 dark:bg-red-900/20';
    if (isDragActive) return 'border-blue-400 bg-blue-50 dark:border-blue-500 dark:bg-blue-900/20 scale-105';
    if (uploadStatus === 'success') return 'border-green-400 bg-green-50 dark:border-green-500 dark:bg-green-900/20';
    return 'border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-slate-50 dark:hover:bg-slate-800/50';
  };

  const getIconAndText = () => {
    if (uploadStatus === 'uploading') {
      return {
        icon: <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full" />,
        title: 'Mengupload...',
        description: 'Mohon tunggu sebentar'
      };
    }
    
    if (uploadStatus === 'success') {
      return {
        icon: <CheckCircle className="w-8 h-8 text-green-500" />,
        title: 'Upload Berhasil!',
        description: 'File siap untuk dianalisis'
      };
    }

    if (isDragActive) {
      return {
        icon: <Upload className="w-8 h-8 text-blue-500 animate-bounce" />,
        title: 'Lepaskan file di sini',
        description: 'File akan diupload otomatis'
      };
    }

    return {
      icon: <File className="w-8 h-8 text-slate-400" />,
      title: 'Drag & drop file atau klik untuk browse',
      description: 'Mendukung semua jenis file'
    };
  };

  const { icon, title, description } = getIconAndText();

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`
          relative overflow-hidden rounded-xl border-2 border-dashed p-8 text-center cursor-pointer
          transition-all duration-300 ease-in-out transform w-full max-w-5xl
          ${getDropzoneStyles()}
        `}
      >
        <input {...getInputProps()} />
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400" />
        </div>
        
        <div className="relative z-10 space-y-4">
          <div className="flex justify-center">
            {icon}
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">
              {title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {description}
            </p>
          </div>

          {uploadStatus === 'idle' && (
            <Button 
              variant="outline" 
              className="mt-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-300 dark:border-slate-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-300"
            >
              <Upload className="w-4 h-4 mr-2" />
              Pilih File
            </Button>
          )}
        </div>
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400 text-center">
        <p>File akan diproses di browser Anda. Data tidak akan dikirim ke server.</p>
      </div>
    </div>
  );
}