import React from 'react';

type ButtonProps = {
  onClick: () => void;
  disabled?: boolean;
  label: string;
};

const Button: React.FC<ButtonProps> = ({ onClick, disabled = false, label }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:opacity-50"
      aria-label={label}
    >
      {label}
    </button>
  );
};

export default Button;