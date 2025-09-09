import React from "react";

export function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`rounded-3xl border border-white/60 bg-white/80 shadow-xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "", ...props }) {
  return (
    <div className={`p-4 border-b border-white/50 font-bold ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "", ...props }) {
  return (
    <h3 className={`text-xl font-extrabold ${className}`} {...props}>
      {children}
    </h3>
  );
}

export function CardContent({ children, className = "", ...props }) {
  return (
    <div className={`p-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = "", ...props }) {
  return (
    <div className={`p-4 border-t border-white/50 text-right ${className}`} {...props}>
      {children}
    </div>
  );
}
