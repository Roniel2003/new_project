import React from "react";

export function Card({
  title,
  children,
  className = "",
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-gray-900 border border-gray-800 rounded-xl shadow-xl p-6 hover:border-gray-700 transition ${className}`}>
      {title && <h3 className="text-xl font-semibold mb-4 text-white">{title}</h3>}
      {children}
    </div>
  );
}
