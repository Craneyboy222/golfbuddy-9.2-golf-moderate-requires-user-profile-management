import React from 'react';
import { useState } from 'react';

interface RatingProps {
  maxRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, onRate }) => {
  const [currentRating, setCurrentRating] = useState(0);

  const handleRating = (rating: number) => {
    setCurrentRating(rating);
    onRate(rating);
  };

  return (
    <div className="flex">
      {[...Array(maxRating)].map((_, index) => (
        <button
          key={index}
          onClick={() => handleRating(index + 1)}
          className={`p-1 ${currentRating > index ? 'text-yellow-500' : 'text-gray-400'}`}
          aria-label={`Rate ${index + 1} stars`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;
