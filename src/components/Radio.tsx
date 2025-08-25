import React from 'react';

type RadioProps = {
  label: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const Radio: React.FC<RadioProps> = ({ label, name, value, checked, onChange }) => (
  <div className="flex items-center mb-4">
    <input
      id={`${name}-${value}`}
      name={name}
      type="radio"
      value={value}
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
    />
    <label htmlFor={`${name}-${value}`} className="ml-2 block text-sm text-gray-900">
      {label}
    </label>
  </div>
);

export default Radio;