import React from "react";

export const Badge = ({ className = "", variant, ...props }: { className?: string; variant?: string } & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`inline-flex items-center px-2 py-1 text-sm rounded-full bg-gray-200 text-gray-800 ${className}`} {...props} />
);