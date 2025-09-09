import React from "react";
import { Input } from "./Input"; // Import your existing Input component

export function InputOnImage({ label, imageUrl, className = "", ...props }) {
  return (
    <div className="relative w-full max-w-sm">
      {/* Background image */}
      <img
        src={imageUrl}
        alt="Background"
        className="w-full h-48 object-cover rounded-lg"
      />

      {/* Input overlay */}
      <div className="absolute inset-0 flex items-end justify-center p-4">
        <Input
          label={label}
          className={className}
          {...props}
        />
      </div>
    </div>
  );
}
