import React from "react";

export function Input({ label, className = "", ...props }) {
  return (
    <div className="relative w-full">
      <input
        placeholder=" "
        className={`peer w-full rounded-md border border-gray-300 px-2 pt-2 pb-1 text-gray-800 text-xs placeholder-transparent 
          shadow-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-400 focus:outline-none transition-all duration-200 ${className}`}
        {...props}
      />
      <label
        className="absolute left-2 top-1 text-gray-500 text-[10px] transition-all duration-200 
          peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-gray-400 
          peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-rose-500"
      >
        {label}
      </label>
    </div>
  );
}
