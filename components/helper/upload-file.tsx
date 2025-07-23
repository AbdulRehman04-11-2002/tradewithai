import React from 'react';
import { Upload, FileText, XCircle } from 'lucide-react';
import { Input } from "@/components/ui/input";

interface UploadFieldProps {
  fieldName: string;
}

const UploadFile: React.FC<UploadFieldProps> = ({ fieldName }) => {
  const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const filesArray = Array.from(event.target.files);
      setSelectedFiles(filesArray);
      console.log(`Files for ${fieldName}:`, filesArray.map(file => file.name));
    }
  };

  const handleRemoveFile = (fileName: string) => {
    setSelectedFiles(prevFiles => prevFiles.filter(file => file.name !== fileName));
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col items-center justify-center border border-dashed border-gray-400 rounded-md p-4 text-center text-gray-600 cursor-pointer hover:border-blue-500 transition-colors duration-200 relative group">
        <Input
          type="file"
          className="absolute inset-0 opacity-0 cursor-pointer z-10"
          onChange={handleFileChange}
          multiple
        />
        <Upload className="mx-auto w-6 h-6 mb-2 text-gray-500 group-hover:text-blue-600 transition-colors duration-200" />
        <span className="text-sm">Drag files here or click to select</span>
        <span className="text-xs text-gray-400 mt-1">({fieldName})</span>
      </div>
      {selectedFiles.length > 0 && (
        <div className="mt-2 p-2 border border-gray-200 rounded-md bg-gray-50">
          <p className="text-sm font-semibold text-gray-700 mb-1">Uploaded Files:</p>
          <ul className="list-none p-0 m-0">
            {selectedFiles.map((file, index) => (
              <li key={index} className="flex items-center justify-between text-sm text-gray-800 py-1">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-500" />
                  <span>{file.name}</span>
                </div>
                <XCircle
                  className="w-4 h-4 text-red-500 cursor-pointer hover:text-red-700"
                  onClick={() => handleRemoveFile(file.name)}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default UploadFile;