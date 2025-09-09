import React from "react";

export function Select({ children, className = "", ...props }) {
  return (
    <select className={`rounded-md border border-gray-300 px-3 py-2 ${className}`} {...props}>
      {children}
    </select>
  );
}

export function SelectTrigger(props) {
  return <div {...props} />;
}

export function SelectValue(props) {
  return <span {...props} />;
}

export function SelectContent(props) {
  return <div {...props} />;
}

export function SelectItem({ children, className = "", ...props }) {
  return (
    <div className={`cursor-pointer p-1 ${className}`} {...props}>
      {children}
    </div>
  );
}
