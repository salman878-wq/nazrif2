import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, light = false }) => {
  return (
    <div className="text-center mb-12">
      <h2 className={`font-display text-3xl md:text-5xl font-bold mb-4 ${light ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h2>
      <div className="flex justify-center items-center gap-4 mb-4">
        <div className={`h-px w-16 ${light ? 'bg-pink-300' : 'bg-pink-300'}`}></div>
        <span className="text-2xl">🌸</span>
        <div className={`h-px w-16 ${light ? 'bg-pink-300' : 'bg-pink-300'}`}></div>
      </div>
      {subtitle && (
        <p className={`font-sans text-lg ${light ? 'text-pink-100' : 'text-gray-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};