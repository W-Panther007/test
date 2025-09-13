import React from 'react';

interface ResultCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({ 
  title, 
  children, 
  className = '' 
}) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      {children}
    </div>
  );
};

interface StatItemProps {
  label: string;
  value: string | number;
  suffix?: string;
  className?: string;
}

export const StatItem: React.FC<StatItemProps> = ({ 
  label, 
  value, 
  suffix = '', 
  className = '' 
}) => {
  return (
    <div className={`text-center p-4 bg-gray-50 rounded-lg ${className}`}>
      <div className="text-2xl font-bold text-gray-900 mb-1">
        {value}{suffix}
      </div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
};

interface PortfolioItemProps {
  ticker: string;
  weight: number;
}

export const PortfolioItem: React.FC<PortfolioItemProps> = ({ ticker, weight }) => {
  return (
    <div className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-lg">
      <span className="font-semibold text-gray-900">{ticker}</span>
      <span className="text-primary-700 font-semibold">{(weight * 100).toFixed(1)}%</span>
    </div>
  );
};