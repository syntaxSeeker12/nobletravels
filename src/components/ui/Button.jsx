import React from "react";

export function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",  // e.g., primary, outline, secondary
  size = "md",          // e.g., sm, md, lg
  disabled = false,
  className = "",
  ...props
}) {
  const baseStyles = "rounded-2xl shadow-lg font-semibold transition-colors";
  
  const variants = {
    primary: "bg-rose-600 text-white hover:bg-rose-700",
    outline: "border border-rose-600 text-rose-600 hover:bg-rose-100",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-5 py-2 text-base",
    lg: "px-7 py-3 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
