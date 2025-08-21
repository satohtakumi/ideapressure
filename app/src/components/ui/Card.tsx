import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'small' | 'medium' | 'large';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'medium',
}) => {
  const baseClasses = 'bg-white rounded-lg shadow-md border border-gray-200';
  
  const paddingClasses = {
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8',
  };
  
  const classes = `${baseClasses} ${paddingClasses[padding]} ${className}`.trim();
  
  return (
    <div className={classes}>
      {children}
    </div>
  );
};