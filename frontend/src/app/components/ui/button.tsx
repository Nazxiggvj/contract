import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
  children: React.ReactNode;
}

export function Button({ variant = "default", children, ...props }: ButtonProps) {
  const base = "px-4 py-2 rounded-lg font-semibold transition-all duration-200 ease-in-out";

  const styles =
    variant === "outline"
      ? `${base} border-2 border-green-400 text-green-400 bg-white hover:bg-green-400 hover:text-white`
      : `${base} bg-green-400 text-white hover:bg-green-500`;

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
