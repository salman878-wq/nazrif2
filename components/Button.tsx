import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-8 py-3 rounded-full font-serif font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg tracking-wide";
  
  const variants = {
    primary: "bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-pink-300/50 border border-transparent hover:shadow-pink-400/60",
    secondary: "bg-white text-pink-700 border border-pink-200 hover:bg-pink-50 shadow-sm",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white/20"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};