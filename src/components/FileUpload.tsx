import { useState, useRef, ChangeEvent } from 'react';

interface FileUploadProps {
  onFileSelected: (file: File) => void;
  accept?: string;
  label?: string;
}

export function FileUpload({ onFileSelected, accept = '.xlsx', label = 'Upload Excel File' }: FileUploadProps) {
  const [fileName, setFileName] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelected(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.xlsx')) {
      setFileName(file.name);
      onFileSelected(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${isDragging ? '#646cff' : '#ccc'}`,
          borderRadius: '8px',
          padding: '40px',
          textAlign: 'center',
          cursor: 'pointer',
          backgroundColor: isDragging ? '#f0f0ff' : '#fafafa',
          transition: 'all 0.3s ease',
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
        <div style={{ marginBottom: '10px', fontSize: '48px' }}>📄</div>
        <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>{label}</div>
        {fileName ? (
          <div style={{ color: '#646cff', fontSize: '14px' }}>
            Selected: {fileName}
          </div>
        ) : (
          <div style={{ color: '#888', fontSize: '14px' }}>
            Click to browse or drag and drop your .xlsx file here
          </div>
        )}
      </div>
    </div>
  );
}
