import React from 'react';

interface InputFieldProps {
  label: string;
  id: string;
  type: string;
  placeholder: string;
  value: string | number;
  onChange: (value: string) => void;
  error?: string;
  prefix?: string;
  required?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  id,
  type,
  placeholder,
  value,
  onChange,
  error,
  prefix,
  required = false,
}) => {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {prefix && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-500 text-sm font-medium">{prefix}</span>
          </div>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-4 py-3 ${prefix ? 'pl-8' : ''} border rounded-lg text-sm 
            transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 
            focus:border-transparent ${
              error 
                ? 'border-red-300 bg-red-50' 
                : 'border-gray-200 hover:border-gray-300 bg-white'
            }`}
        />
      </div>
      {error && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
};