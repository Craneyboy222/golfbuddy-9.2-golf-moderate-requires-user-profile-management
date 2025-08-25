import React, { useRef } from 'react';
import { Button } from '@mui/material';

const FileUpload: React.FC<{ onUpload: (files: FileList) => void; className?: string; }> = ({ onUpload, className = '' }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      onUpload(files);
    }
  };

  return (
    <div className={`file-upload ${className}`}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      <Button variant="contained" onClick={() => fileInputRef.current?.click()}>
        Upload File
      </Button>
    </div>
  );
};

export default FileUpload;