import React from 'react';
import { Rating } from '@mui/material';

interface ReviewProps {
  value: number;
  onChange: (event: React.ChangeEvent<{}>, newValue: number | null) => void;
}

const Review: React.FC<ReviewProps> = ({ value, onChange }) => {
  return (
    <Rating
      name="user-rating"
      value={value}
      onChange={onChange}
      aria-label="User rating"
    />
  );
};

export default Review;