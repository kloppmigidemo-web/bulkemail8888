
import React, { useCallback, useState } from 'react';

// This will be available globally from the script tag in index.html
declare const XLSX: any;

interface FileUploadProps {
  onFileParsed: (emails: string[]) => void;
  isSending: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileParsed, isSending }) => {
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const isValidEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setError(null);
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const json: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        const emails = json
          .flat()
          .filter(cell => typeof cell === 'string' && isValidEmail(cell))
          .map(cell => (cell as string).trim());
        
        const uniqueEmails = [...new Set(emails)];

        if (uniqueEmails.length === 0) {
          setError('No valid email addresses found in the file.');
          onFileParsed([]);
        } else {
          onFileParsed(uniqueEmails);
        }
      } catch (err) {
        console.error("Error parsing file:", err);
        setError("Failed to parse the file. Please ensure it's a valid Excel or CSV file.");
        onFileParsed([]);
      }
    };

    reader.onerror = () => {
        setError("Error reading the file.");
        onFileParsed([]);
    };
    
    reader.readAsArrayBuffer(file);
    // Reset file input value to allow re-uploading the same file
    event.target.value = '';
  }, [onFileParsed]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-slate-800">1. Upload Recipients</h2>
      <label 
        htmlFor="file-upload" 
        className={`w-full flex flex-col items-center px-4 py-6 bg-white text-sky-600 rounded-lg shadow-sm tracking-wide uppercase border-2 border-dashed border-slate-300 cursor-pointer hover:bg-sky-50 hover:border-sky-500 transition-all ${isSending ? 'cursor-not-allowed opacity-50' : ''}`}
      >
        <svg className="w-8 h-8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
          <path d="M16.88 9.1A4 4 0 0 1 16 17H5a5 5 0 0 1-1-9.9V7a3 3 0 0 1 4.52-2.59A4.98 4.98 0 0 1 17 8c0 .38-.04.74-.12 1.1zM11 11h3l-4 4-4-4h3v-4h2v4z" />
        </svg>
        <span className="mt-2 text-base leading-normal">
          {fileName || 'Select a file'}
        </span>
        <span className="text-xs text-slate-500 mt-1">
          (.xlsx, .xls, .csv)
        </span>
      </label>
      <input 
        id="file-upload" 
        type="file" 
        className="hidden" 
        onChange={handleFileChange}
        accept=".xlsx, .xls, .csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
        disabled={isSending}
      />
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
};
