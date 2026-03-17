
'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'accent' | 'outline';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'outline', className = '', ...props }) => {
  const baseStyles =
    'px-8 py-3 font-body text-sm uppercase tracking-[0.3em] transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    accent: 'bg-accent text-background border border-accent hover:bg-accent/90',
    outline: 'bg-transparent border border-primary text-primary hover:border-accent hover:text-accent',
  };

  return (
    <button className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
