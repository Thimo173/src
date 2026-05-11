import React from "react";

export const Progress = ({ value = 0, className = "" }: { value?: number; className?: string }) => (
  <div className={`w-full bg-gray-200 rounded-full h-2 ${className}`}>
    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${value}%` }} />
  </div>
);