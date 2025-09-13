import React from 'react';

interface SelectFieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; description?: string }[];
  error?: string;
  required?: boolean;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  label,
  id,
  value,
  onChange,
  options,
  error,
  required = false,
}) => {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-4 py-3 border rounded-lg text-sm appearance-none bg-white
          transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 
          focus:border-transparent cursor-pointer ${
            error 
              ? 'border-red-300 bg-red-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
      >
        <option value="">Select risk tolerance</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
      {value && (
        <p className="text-xs text-gray-600 mt-1">
          {options.find(opt => opt.value === value)?.description}
        </p>
      )}
    </div>
  );
};