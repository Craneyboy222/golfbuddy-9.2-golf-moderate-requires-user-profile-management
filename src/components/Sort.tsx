import React from 'react';

interface SortProps {
  sortOptions: string[];
  onSortChange: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ sortOptions, onSortChange }) => {
  return (
    <div className="flex items-center">
      <select
        onChange={(e) => onSortChange(e.target.value)}
        className="border p-2 rounded"
        aria-label="Sort options"
      >
        {sortOptions.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
};

export default Sort;
