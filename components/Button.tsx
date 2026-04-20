import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  href?: string;
}

export default function Button({ variant = 'primary', children, href = '#' }: ButtonProps) {
  const baseStyles = 'px-6 py-3 text-sm font-medium transition-colors duration-100 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-black focus-visible:outline-offset-2';
  
  const variantStyles = {
    primary: 'bg-black text-white hover:bg-white hover:text-black border border-black',
    secondary: 'bg-white text-black border border-black hover:bg-black hover:text-white'
  };

  return (
    <a
      href={href}
      className={`${baseStyles} ${variantStyles[variant]}`}
    >
      {children}
    </a>
  );
}
