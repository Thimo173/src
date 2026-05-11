import React from "react";

export const Tabs = ({ children, defaultValue, ...props }: { children: React.ReactNode; defaultValue?: string } & React.HTMLAttributes<HTMLDivElement>) => (
  <div {...props}>{children}</div>
);

export const TabsList = ({ children, className = "", ...props }: { children: React.ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`flex gap-2 border-b ${className}`} {...props}>{children}</div>
);

export const TabsTrigger = ({ value, children, ...props }: { value: string; children: React.ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button className="px-4 py-2 border-b-2 border-transparent hover:border-blue-500" data-value={value} {...props}>
    {children}
  </button>
);

export const TabsContent = ({ children, value, className = "", ...props }: { children: React.ReactNode; value?: string; className?: string } & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`mt-4 ${className}`} data-value={value} {...props}>{children}</div>
);