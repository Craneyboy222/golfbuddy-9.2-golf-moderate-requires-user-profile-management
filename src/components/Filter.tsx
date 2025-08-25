import React from 'react';
import { useState } from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selected: string[]) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleOptionChange = (option: string) => {
    const updatedOptions = selectedOptions.includes(option)
      ? selectedOptions.filter(opt => opt !== option)
      : [...selectedOptions, option];
    setSelectedOptions(updatedOptions);
    onFilterChange(updatedOptions);
  };

  return (
    <div className="flex flex-wrap">
      {options.map(option => (
        <label key={option} className="mr-4">
          <input
            type="checkbox"
            value={option}
            checked={selectedOptions.includes(option)}
            onChange={() => handleOptionChange(option)}
            className="mr-2"
            aria-label={`Filter by ${option}`}
          />
          {option}
        </label>
      ))}
    </div>
  );
};

export default Filter;
