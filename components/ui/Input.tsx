
'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

const Input: React.FC<InputProps> = ({ label, id, ...props }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-body uppercase tracking-wider text-primary/70 mb-2">
        {label}
      </label>
      <input
        id={id}
        className="w-full bg-transparent border-0 border-b border-primary/30 py-2 text-lunar-white placeholder-primary/50 focus:outline-none focus:ring-0 focus:border-accent transition-colors"
        {...props}
      />
    </div>
  );
};

export default Input;
