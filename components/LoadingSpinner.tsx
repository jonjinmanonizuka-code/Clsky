
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-white">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white/80"></div>
      <p className="mt-4 text-lg">กำลังโหลดข้อมูล...</p>
    </div>
  );
};

export default LoadingSpinner;
