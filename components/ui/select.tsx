import React from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  value?: string;
  onValueChange?: (value: string) => void;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ value, onValueChange, onChange, ...props }, ref) => (
    <select
      ref={ref}
      value={value}
      onChange={(e) => {
        onValueChange?.(e.target.value);
        onChange?.(e);
      }}
      className="border border-gray-300 rounded px-3 py-2"
      {...props}
    />
  )
);

Select.displayName = "Select";

export const SelectTrigger = ({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`border border-gray-300 rounded px-3 py-2 cursor-pointer ${className}`} {...props} />
);

export const SelectValue = ({ placeholder = "" }: { placeholder?: string }) => <span>{placeholder}</span>;

export const SelectContent = ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div {...props}>{children}</div>
);

export const SelectItem = ({ value, children, ...props }: { value: string; children: React.ReactNode } & React.HTMLAttributes<HTMLDivElement>) => (
  <option value={value} {...props}>
    {children}
  </option>
);