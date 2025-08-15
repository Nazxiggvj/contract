import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
  children: React.ReactNode;
}

export function Button({ variant = "default", children, ...props }: ButtonProps) {
  const base = "px-4 py-2 rounded-lg font-semibold transition-colors";
  const styles =
    variant === "outline"
      ? `${base} border border-gray-300 bg-transparent text-gray-900 hover:bg-gray-100`
      : `${base} bg-green-400 text-gray-900 hover:bg-green-500`;

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
