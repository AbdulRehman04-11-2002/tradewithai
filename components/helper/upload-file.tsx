import React from 'react';
import { FileText } from 'lucide-react';
import { Input } from "@/components/ui/input";

interface UploadFieldProps {
  fieldName: string;
}

const UploadFile: React.FC<UploadFieldProps> = ({ fieldName }) => {
  const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);
  console.log(selectedFiles);
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const filesArray = Array.from(event.target.files);
      setSelectedFiles(filesArray);
      console.log(`Files for ${fieldName}:`, filesArray.map(file => file.name));
    }
  };

  return (
    <div className="w-full">
      {/* Upload Area */}
      <div className="relative bg-white border border-dashed border-[#dcdce4] rounded-[4px] h-[114px] cursor-pointer hover:border-[#293fcc] transition-colors duration-200 group">
        <Input
          type="file"
          className="absolute inset-0 opacity-0 cursor-pointer z-10"
          onChange={handleFileChange}
          multiple
        />
        
        {/* Document Icon */}
        <div className="absolute top-[8px] left-1/2 transform -translate-x-1/2">
          <div className="w-[40px] h-[40px] bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition-colors duration-200">
            <FileText className="w-[20px] h-[20px] text-gray-600" />
          </div>
        </div>
        
        {/* Text Content */}
        <div className="absolute bottom-[8px] left-[8px] right-[8px] text-center">
          <p className="font-['Roboto:Bold',_sans-serif] font-bold text-[14px] leading-[20px] text-[#32324d] mb-1">
            Drag your files here
          </p>
          <p className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#8e8ea9]">
            or click to select from your device
          </p>
        </div>
      </div>
    </div>
  );
};

export default UploadFile;