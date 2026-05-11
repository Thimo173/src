import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "md", ...props }, ref) => {
    const variants = {
      default: "bg-primary text-white",
      outline: "border border-gray-300",
      ghost: "hover:bg-gray-100",
    };

    const sizes = {
      sm: "px-2 py-1 text-sm",
      md: "px-4 py-2",
      lg: "px-6 py-3 text-lg",
    };

    return (
      <button
        ref={ref}
        className={`${variants[variant]} ${sizes[size]} rounded cursor-pointer ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";